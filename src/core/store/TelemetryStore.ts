import type { ITelemetryStore, TelemetryStoreState, TelemetryRow } from '../types/telemetry';

export class TelemetryStore implements ITelemetryStore {
  private dataset: Map<string, TelemetryRow> = new Map();
  private orderedIds: string[] = [];
  private maxRows = 5000;
  private listeners: Set<() => void> = new Set();

  private binDuration = 1000; // 1 second
  private bins: { timestamp: number; count: number }[] = [];
  private cachedRowsArray: TelemetryRow[] | null = null;
  private state: TelemetryStoreState;

  constructor() {
    this.state = {
      dataset: this.dataset,
      orderedIds: this.orderedIds,
      isPaused: false,
      statistics: {
        batchesProcessed: 0,
        rowsProcessed: 0,
        avgBatchSize: 0,
        lastBatchTime: 0,
        eventsPerSecond: 0,
        droppedBatches: 0,
        pausedDuration: 0,
        processingLatency: 0
      },
      connectionStatus: 'disconnected',
      lastUpdated: Date.now()
    };
  }

  public getState(): TelemetryStoreState {
    return this.state;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public addBatch(rows: TelemetryRow[]): void {
    if (this.state.isPaused) return; // QueueManager manages pause buffering

    const now = Date.now();
    this.cachedRowsArray = null; // Invalidate cache

    // 1. O(1) Map Insertion and Order Cache tracking
    for (const row of rows) {
      this.dataset.set(row.internal_uid, row);
      this.orderedIds.push(row.internal_uid);
    }

    // 2. FIFO Eviction for constant memory
    if (this.orderedIds.length > this.maxRows) {
      const evictCount = this.orderedIds.length - this.maxRows;
      const toEvict = this.orderedIds.slice(0, evictCount);
      for (const uid of toEvict) {
        this.dataset.delete(uid);
      }
      this.orderedIds = this.orderedIds.slice(evictCount);
    }

    // 3. Stats Engine Calculations
    const stats = this.state.statistics;
    const nextBatches = stats.batchesProcessed + 1;
    const nextRows = stats.rowsProcessed + rows.length;
    const nextAvg = Math.round(
      ((stats.avgBatchSize * stats.batchesProcessed) + rows.length) / nextBatches * 100
    ) / 100;

    // Rolling bins for eventsPerSecond calculation (low GC pressure)
    const currentBinStart = Math.floor(now / this.binDuration) * this.binDuration;
    if (this.bins.length > 0 && this.bins[this.bins.length - 1].timestamp === currentBinStart) {
      this.bins[this.bins.length - 1].count += rows.length;
    } else {
      this.bins.push({ timestamp: currentBinStart, count: rows.length });
    }

    const cutoff = now - 5000;
    this.bins = this.bins.filter(bin => bin.timestamp >= cutoff);

    let nextEps = 0;
    if (this.bins.length > 0) {
      const totalCount = this.bins.reduce((sum, bin) => sum + bin.count, 0);
      const span = Math.max(1000, now - this.bins[0].timestamp) / 1000;
      nextEps = Math.round((totalCount / span) * 10) / 10;
    }

    this.state = {
      dataset: this.dataset,
      orderedIds: this.orderedIds,
      isPaused: this.state.isPaused,
      statistics: {
        ...stats,
        batchesProcessed: nextBatches,
        rowsProcessed: nextRows,
        avgBatchSize: nextAvg,
        lastBatchTime: now,
        eventsPerSecond: nextEps
      },
      connectionStatus: this.state.connectionStatus,
      lastUpdated: now
    };

    this.emitChange();
  }

  public setPaused(paused: boolean): void {
    if (this.state.isPaused === paused) return;
    this.state = {
      ...this.state,
      isPaused: paused,
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public setConnectionStatus(status: 'connected' | 'disconnected'): void {
    if (this.state.connectionStatus === status) return;
    this.state = {
      ...this.state,
      connectionStatus: status,
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public updateLatency(latencyMs: number): void {
    const nextLatency = Math.round(latencyMs * 10) / 10;
    this.state = {
      ...this.state,
      statistics: {
        ...this.state.statistics,
        processingLatency: nextLatency
      },
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public incrementDropped(): void {
    this.state = {
      ...this.state,
      statistics: {
        ...this.state.statistics,
        droppedBatches: this.state.statistics.droppedBatches + 1
      },
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public clear(): void {
    this.dataset.clear();
    this.orderedIds = [];
    this.cachedRowsArray = null;
    this.bins = [];
    this.state = {
      dataset: this.dataset,
      orderedIds: this.orderedIds,
      isPaused: this.state.isPaused,
      statistics: {
        batchesProcessed: 0,
        rowsProcessed: 0,
        avgBatchSize: 0,
        lastBatchTime: 0,
        eventsPerSecond: 0,
        droppedBatches: 0,
        pausedDuration: 0,
        processingLatency: 0
      },
      connectionStatus: this.state.connectionStatus,
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public getRowsArray(): TelemetryRow[] {
    if (this.cachedRowsArray) {
      return this.cachedRowsArray;
    }

    const rows: TelemetryRow[] = [];
    for (const uid of this.orderedIds) {
      const row = this.dataset.get(uid);
      if (row) {
        rows.push(row);
      }
    }
    this.cachedRowsArray = rows;
    return rows;
  }

  private emitChange(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (error) {
        console.error('TelemetryStore subscription listener failed:', error);
      }
    }
  }
}
