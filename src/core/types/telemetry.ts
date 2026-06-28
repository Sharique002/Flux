export interface IncomingRow {
  id?: string;
  timestamp?: number;
  agent: string;
  status: string;
  message: string;
  metricValue?: number;
  country?: string;
  department?: string;
  revenue?: number;
}

export interface IncomingBatch {
  batchId: string;
  timestamp: number;
  data: IncomingRow[];
}

export interface TelemetryRow {
  readonly internal_uid: string;
  readonly timestamp: number;
  readonly timeStr: string;
  readonly agent: string;
  readonly status: 'info' | 'success' | 'warn';
  readonly message: string;
  readonly metricValue?: number;
  readonly country: string;
  readonly department: string;
  readonly revenue: number;
}

export interface StreamStatistics {
  batchesProcessed: number;
  rowsProcessed: number;
  avgBatchSize: number;
  lastBatchTime: number;
  eventsPerSecond: number;
  droppedBatches: number;
  pausedDuration: number;
  processingLatency: number; // In milliseconds
}

export interface TelemetryStoreState {
  dataset: Map<string, TelemetryRow>;
  orderedIds: string[];
  isPaused: boolean;
  statistics: StreamStatistics;
  connectionStatus: 'connected' | 'disconnected';
  lastUpdated: number;
}

export interface AnalyticsStoreState {
  totalRevenue: number;
  statusCounts: Record<'info' | 'success' | 'warn', number>;
  countryCounts: Record<string, number>;
  departmentCounts: Record<string, number>;
  lastUpdated: number;
}

// Interface Contracts for Layer Isolation (FEAS Volume 2)

export interface IEventBus {
  publish(event: string, payload?: unknown): void;
  subscribe(event: string, callback: (payload?: unknown) => void): () => void;
  unsubscribe(event: string, callback: (payload?: unknown) => void): void;
}

export interface IScheduler {
  schedule(task: () => void, priority?: 'immediate' | 'normal' | 'idle'): void;
}

export interface IStreamEngine {
  start(): void;
  stop(): void;
  restart(): void;
  isRunning(): boolean;
}

export interface IBatchProcessor {
  processBatch(batch: IncomingBatch): TelemetryRow[];
}

export interface IQueueManager {
  enqueue(batch: TelemetryRow[]): void;
  pause(): void;
  resume(): void;
  clear(): void;
  getPauseBufferLength(): number;
}

export interface ITelemetryStore {
  getState(): TelemetryStoreState;
  subscribe(listener: () => void): () => void;
  addBatch(rows: TelemetryRow[]): void;
  setPaused(paused: boolean): void;
  setConnectionStatus(status: 'connected' | 'disconnected'): void;
  updateLatency(latencyMs: number): void;
  incrementDropped(): void;
  clear(): void;
}

export interface IAnalyticsStore {
  getState(): AnalyticsStoreState;
  subscribe(listener: () => void): () => void;
  processBatch(rows: TelemetryRow[]): void;
  clear(): void;
}

export interface IStreamSource {
  start(onBatch: (batch: IncomingBatch) => void): void;
  stop(): void;
  isActive(): boolean;
}

// ==========================================
// Virtualization Contracts (FEAS Volume 3)
// ==========================================

export interface IVirtualizer {
  calculateVisibleRange(
    scrollTop: number,
    viewportHeight: number,
    totalRows: number,
    rowHeight: number,
    overscanCount: number
  ): {
    startIndex: number;
    endIndex: number;
    overscanStart: number;
    overscanEnd: number;
    offsetTop: number;
    totalHeight: number;
  };
}

export interface IViewport {
  height: number;
  width: number;
  scrollTop: number;
}

export interface IRowRendererProps {
  readonly row: TelemetryRow;
  readonly index: number;
  readonly style: React.CSSProperties;
  readonly isSelected?: boolean;
  readonly onClick?: (row: TelemetryRow) => void;
}

export interface ICellRendererProps {
  readonly value: string | number;
  readonly type: 'time' | 'agent' | 'status' | 'message' | 'metric' | 'country' | 'department' | 'revenue';
  readonly status?: 'info' | 'success' | 'warn';
}

export interface IGridLayout {
  columns: {
    key: string;
    label: string;
    width: string;
  }[];
}

export interface IScrollManager {
  onScroll(event: React.UIEvent<HTMLDivElement>): void;
  scrollToIndex(index: number): void;
  getScrollTop(): number;
}

export interface SortDescriptor {
  key: string;
  direction: 'asc' | 'desc';
}

export interface FilterState {
  status: string[];
  country: string[];
  department: string[];
}

export interface UIStoreState {
  searchQuery: string;
  filters: FilterState;
  sorts: SortDescriptor[];
  selectedIds: Set<string>;
  columnVisibility: Record<string, boolean>;
  theme: 'dark' | 'light';
  lastUpdated: number;
}


