import type { IQueueManager, TelemetryRow, ITelemetryStore, IAnalyticsStore, IEventBus } from '../types/telemetry';
import { logger } from '../utils/logger';

export class QueueManager implements IQueueManager {
  private incomingQueue: TelemetryRow[] = [];
  private processingQueue: TelemetryRow[] = [];
  private pauseBuffer: TelemetryRow[] = [];
  
  private isPaused = false;
  private store: ITelemetryStore;
  private analyticsStore: IAnalyticsStore;
  private eventBus: IEventBus;

  constructor(store: ITelemetryStore, analyticsStore: IAnalyticsStore, eventBus: IEventBus) {
    this.store = store;
    this.analyticsStore = analyticsStore;
    this.eventBus = eventBus;
  }

  public enqueue(rows: TelemetryRow[]): void {
    if (this.isPaused) {
      // FEAS Layer 5: Store batches in Pause Buffer while paused
      this.pauseBuffer.push(...rows);
      this.eventBus.publish('QUEUE_UPDATED', { pauseBufferLength: this.pauseBuffer.length });
    } else {
      // Add to incoming queue and process
      this.incomingQueue.push(...rows);
      this.processQueue();
    }
  }

  public pause(): void {
    if (this.isPaused) return;
    this.isPaused = true;
    logger.info('QUEUE_PAUSE', 'Telemetry stream buffering initialized (PAUSED)');
    this.store.setPaused(true);
    this.eventBus.publish('PAUSE_ENABLED');
  }

  public resume(): void {
    if (!this.isPaused) return;
    this.isPaused = false;
    logger.info('QUEUE_RESUME', 'Telemetry stream buffer flushing (RESUMED)');
    this.store.setPaused(false);
    this.eventBus.publish('PAUSE_DISABLED');

    // Flush paused buffer atomically
    if (this.pauseBuffer.length > 0) {
      this.processingQueue = Array.from(this.pauseBuffer);
      this.pauseBuffer = [];

      this.eventBus.publish('QUEUE_UPDATED', { pauseBufferLength: 0 });
      this.flushProcessingQueue();
    }
  }

  public clear(): void {
    this.incomingQueue = [];
    this.processingQueue = [];
    this.pauseBuffer = [];
    this.eventBus.publish('QUEUE_UPDATED', { pauseBufferLength: 0 });
  }

  public getPauseBufferLength(): number {
    return this.pauseBuffer.length;
  }

  private processQueue(): void {
    if (this.incomingQueue.length === 0) return;

    // Move to processing
    this.processingQueue = Array.from(this.incomingQueue);
    this.incomingQueue = [];

    this.flushProcessingQueue();
  }

  private flushProcessingQueue(): void {
    if (this.processingQueue.length === 0) return;

    const rowsToFlush = this.processingQueue;
    this.processingQueue = [];

    // Atomic update to stores (single transaction)
    this.store.addBatch(rowsToFlush);
    this.analyticsStore.processBatch(rowsToFlush);
    
    logger.info('BUFFER_FLUSH', `Atomic buffer transaction completed successfully`, {
      flushedRowsCount: rowsToFlush.length
    });
    this.eventBus.publish('BUFFER_FLUSHED', rowsToFlush.length);
  }
}

