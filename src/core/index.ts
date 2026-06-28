import { EventBus } from './events/EventBus';
import { DataStream } from './stream/dataStream';
import { StreamEngine } from './stream/StreamEngine';
import { Scheduler } from './stream/Scheduler';
import { BatchProcessor } from './stream/BatchProcessor';
import { QueueManager } from './queue/QueueManager';
import { TelemetryStore } from './store/TelemetryStore';
import { AnalyticsStore } from './store/AnalyticsStore';
import { StreamController } from './stream/StreamController';
import { UIStore } from './store/UIStore';
import type { IncomingBatch } from './types/telemetry';

// 1. Instantiate Core Subsystems as Singletons
export const eventBus = new EventBus();
export const dataStreamSource = new DataStream();
export const streamEngine = new StreamEngine(dataStreamSource, eventBus);
export const scheduler = new Scheduler('normal'); // Default to requestAnimationFrame
export const batchProcessor = new BatchProcessor();
export const telemetryStore = new TelemetryStore();
export const analyticsStore = new AnalyticsStore();
export const uiStore = new UIStore();
export const queueManager = new QueueManager(telemetryStore, analyticsStore, eventBus);
export const streamController = new StreamController(streamEngine, queueManager, telemetryStore);


// 2. Wire Decoupled Event Pipeline (FEAS Layer Routing)
eventBus.subscribe('BATCH_RECEIVED', (enrichedBatch) => {
  // Paced execution using Scheduler to protect rendering performance
  scheduler.schedule(() => {
    const startTime = performance.now();
    
    // Normalization & Validation
    const processedRows = batchProcessor.processBatch(enrichedBatch as IncomingBatch);
    const latency = performance.now() - startTime;
    
    // Track processing latency metric
    telemetryStore.updateLatency(latency);
    
    // Forward to queues for store commit/buffering
    queueManager.enqueue(processedRows);
    
    // Publish processing finished event
    eventBus.publish('BATCH_PROCESSED', processedRows.length);
  });
});

// Sync connection status in TelemetryStore via stream lifecycle events
eventBus.subscribe('STREAM_STARTED', () => {
  telemetryStore.setConnectionStatus('connected');
});

eventBus.subscribe('STREAM_STOPPED', () => {
  telemetryStore.setConnectionStatus('disconnected');
});

// 3. Export Components for React UI Integration
export { TelemetryGrid } from './components/TelemetryGrid';
export { MetricsPanel } from './components/MetricsPanel';
export { TelemetryToolbar } from './components/TelemetryToolbar';
export { ErrorBoundary } from './components/ErrorBoundary';
export { logger } from './utils/logger';





