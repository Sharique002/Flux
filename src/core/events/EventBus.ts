import type { IEventBus } from '../types/telemetry';

export class EventBus implements IEventBus {
  private listeners: Map<string, Set<(payload?: unknown) => void>> = new Map();

  public publish(event: string, payload?: unknown): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      // Create a copy of the list to prevent concurrent modification issues during execution
      const callbacksCopy = Array.from(callbacks);
      for (const callback of callbacksCopy) {
        try {
          callback(payload);
        } catch (error) {
          console.error(`EventBus Error: Failed to execute listener for event "${event}"`, error);
        }
      }
    }
  }

  public subscribe(event: string, callback: (payload?: unknown) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    return () => this.unsubscribe(event, callback);
  }

  public unsubscribe(event: string, callback: (payload?: unknown) => void): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback);
      if (callbacks.size === 0) {
        this.listeners.delete(event);
      }
    }
  }
}
