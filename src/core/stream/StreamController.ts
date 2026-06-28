import type { IStreamEngine, IQueueManager, ITelemetryStore } from '../types/telemetry';

export class StreamController {
  private engine: IStreamEngine;
  private queueManager: IQueueManager;
  private store: ITelemetryStore;

  constructor(engine: IStreamEngine, queueManager: IQueueManager, store: ITelemetryStore) {
    this.engine = engine;
    this.queueManager = queueManager;
    this.store = store;
  }

  public start(): void {
    this.engine.start();
    this.store.setConnectionStatus('connected');
  }

  public stop(): void {
    this.engine.stop();
    this.store.setConnectionStatus('disconnected');
    this.queueManager.clear();
  }

  public restart(): void {
    this.engine.restart();
    this.store.setConnectionStatus('connected');
  }

  public pause(): void {
    this.queueManager.pause();
  }

  public resume(): void {
    this.queueManager.resume();
  }

  public isRunning(): boolean {
    return this.engine.isRunning();
  }

  public isPaused(): boolean {
    return this.store.getState().isPaused;
  }
  
  public getPauseBufferLength(): number {
    return this.queueManager.getPauseBufferLength();
  }
}
