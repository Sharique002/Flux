import type { IStreamEngine, IStreamSource, IEventBus, IncomingBatch } from '../types/telemetry';
import { logger } from '../utils/logger';

export class StreamEngine implements IStreamEngine {
  private source: IStreamSource;
  private eventBus: IEventBus;
  private active = false;

  constructor(source: IStreamSource, eventBus: IEventBus) {
    this.source = source;
    this.eventBus = eventBus;
  }

  public start(): void {
    if (this.active) return;
    
    this.active = true;
    logger.info('STREAM_START', 'Stream ingestion engine started successfully');
    this.eventBus.publish('STREAM_STARTED');
    
    this.source.start((batch) => {
      this.handleBatch(batch);
    });
  }

  public stop(): void {
    if (!this.active) return;
    
    this.source.stop();
    this.active = false;
    logger.info('STREAM_STOP', 'Stream ingestion engine stopped successfully');
    this.eventBus.publish('STREAM_STOPPED');
  }

  public restart(): void {
    this.stop();
    this.start();
  }

  public isRunning(): boolean {
    return this.active;
  }

  private handleBatch(batch: IncomingBatch): void {
    // 1. Structure validation
    if (!batch || !batch.batchId || !Array.isArray(batch.data)) {
      logger.warn('BATCH_REJECTED', 'Ingestion batch failed structure validation parameters', {
        batchId: batch ? batch.batchId : 'unknown'
      });
      return;
    }
    
    // 2. Attach metadata
    const enrichedBatch = {
      ...batch,
      ingestedAt: Date.now()
    };
    
    // 3. Publish stream event
    this.eventBus.publish('BATCH_RECEIVED', enrichedBatch);
  }
}

