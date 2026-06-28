import type { IScheduler } from '../types/telemetry';

export class Scheduler implements IScheduler {
  private mode: 'immediate' | 'normal' | 'idle' = 'normal';

  constructor(mode?: 'immediate' | 'normal' | 'idle') {
    if (mode) {
      this.mode = mode;
    }
  }

  public setMode(mode: 'immediate' | 'normal' | 'idle'): void {
    this.mode = mode;
  }

  public schedule(task: () => void, priority?: 'immediate' | 'normal' | 'idle'): void {
    const activePriority = priority || this.mode;

    switch (activePriority) {
      case 'immediate':
        task();
        break;
        
      case 'idle':
        if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
          (window as unknown as { requestIdleCallback: (cb: () => void, options?: { timeout: number }) => void }).requestIdleCallback(() => task(), { timeout: 100 });
        } else {
          setTimeout(task, 16); // Fallback to ~1 frame latency
        }
        break;
        
      case 'normal':
      default:
        if (typeof window !== 'undefined' && 'requestAnimationFrame' in window) {
          window.requestAnimationFrame(() => task());
        } else {
          setTimeout(task, 0);
        }
        break;
    }
  }
}
