import { useSyncExternalStore, useState, useEffect } from 'react';
import { telemetryStore, analyticsStore, uiStore, eventBus, queueManager } from '../index';
import * as selectors from '../selectors/telemetrySelectors';
import type { TelemetryRow, StreamStatistics, AnalyticsStoreState } from '../types/telemetry';

// ==========================================
// Generic Subscriptions (FEAS Layer 9)
// ==========================================

/**
 * Generic subscription hook for subscribing to slice of TelemetryStore state.
 */
export function useTelemetryStore<T>(selector: (store: typeof telemetryStore) => T): T {
  return useSyncExternalStore(
    (callback) => telemetryStore.subscribe(callback),
    () => selector(telemetryStore),
    () => selector(telemetryStore)
  );
}

/**
 * Generic subscription hook for subscribing to slice of AnalyticsStore state.
 */
export function useAnalyticsStore<T>(selector: (store: typeof analyticsStore) => T): T {
  return useSyncExternalStore(
    (callback) => analyticsStore.subscribe(callback),
    () => selector(analyticsStore),
    () => selector(analyticsStore)
  );
}

// ==========================================
// Granular Custom Hooks (FEAS Layer 9)
// ==========================================

/**
 * Subscribes to the reference-stable array of processed telemetry rows.
 * Updates ONLY when rows are added or evicted.
 */
export function useTelemetryRows(): TelemetryRow[] {
  return useTelemetryStore(selectors.selectRows);
}

/**
 * Subscribes to telemetry stream statistics (EPS, latencies, etc.).
 */
export function useTelemetryStats(): StreamStatistics {
  return useTelemetryStore(selectors.selectStats);
}

/**
 * Subscribes to the pause state of the streaming system.
 */
export function useTelemetryIsPaused(): boolean {
  return useTelemetryStore(selectors.selectIsPaused);
}

/**
 * Subscribes to the stream's connection status.
 */
export function useTelemetryConnectionStatus(): 'connected' | 'disconnected' {
  return useTelemetryStore(selectors.selectConnectionStatus);
}

/**
 * Subscribes to the complete analytics state.
 */
export function useAnalyticsState(): AnalyticsStoreState {
  return useAnalyticsStore(selectors.selectAnalyticsState);
}

/**
 * Subscribes to total aggregated revenue metrics.
 */
export function useAnalyticsTotalRevenue(): number {
  return useAnalyticsStore(selectors.selectTotalRevenue);
}

/**
 * Subscribes to status counts (info/success/warn) aggregates.
 */
export function useAnalyticsStatusCounts(): Record<'info' | 'success' | 'warn', number> {
  return useAnalyticsStore(selectors.selectStatusCounts);
}

/**
 * Subscribes to country counts aggregates.
 */
export function useAnalyticsCountryCounts(): Record<string, number> {
  return useAnalyticsStore(selectors.selectCountryCounts);
}

/**
 * Subscribes to department counts aggregates.
 */
export function useAnalyticsDepartmentCounts(): Record<string, number> {
  return useAnalyticsStore(selectors.selectDepartmentCounts);
}

// ==========================================
// UI Store Subscriptions (FEAS Layer 9)
// ==========================================

/**
 * Generic subscription hook for UIStore state.
 */
export function useUIStore<T>(selector: (store: typeof uiStore) => T): T {
  return useSyncExternalStore(
    (callback) => uiStore.subscribe(callback),
    () => selector(uiStore),
    () => selector(uiStore)
  );
}

/**
 * Subscribes to the active search query.
 */
export function useUISearchQuery(): string {
  return useUIStore(store => store.getState().searchQuery);
}

/**
 * Subscribes to status, country, and department filters.
 */
export function useUIFilters() {
  return useUIStore(store => store.getState().filters);
}

/**
 * Subscribes to multi-column sort descriptors.
 */
export function useUISorts() {
  return useUIStore(store => store.getState().sorts);
}

/**
 * Subscribes to selected row IDs.
 */
export function useUISelectedIds(): Set<string> {
  return useUIStore(store => store.getState().selectedIds);
}

/**
 * Subscribes to column visibility configuration.
 */
export function useUIColumnVisibility(): Record<string, boolean> {
  return useUIStore(store => store.getState().columnVisibility);
}

/**
 * Subscribes to theme configuration.
 */
export function useUITheme(): 'dark' | 'light' {
  return useUIStore(store => store.getState().theme);
}

/**
 * Subscribes reactively to the pause buffer length from QueueManager via EventBus.
 */
export function usePauseBufferLength(): number {
  const [length, setLength] = useState(() => queueManager.getPauseBufferLength());

  useEffect(() => {
    const unsubscribe = eventBus.subscribe('QUEUE_UPDATED', (payload) => {
      const data = payload as { pauseBufferLength?: number } | undefined;
      if (data && typeof data.pauseBufferLength === 'number') {
        setLength(data.pauseBufferLength);
      }
    });
    return unsubscribe;
  }, []);

  return length;
}

