import { TelemetryStore } from '../store/TelemetryStore';
import { AnalyticsStore } from '../store/AnalyticsStore';
import { QueueManager } from '../queue/QueueManager';
import type { UIStore } from '../store/UIStore';
import { filteringEngine } from '../feature/filtering/filteringEngine';
import { searchEngine } from '../feature/search/searchEngine';
import { sortingEngine } from '../feature/sorting/sortingEngine';
import type { TelemetryRow } from '../types/telemetry';

// ==========================================
// Telemetry Store Selectors (FEAS Layer 8)
// ==========================================

/**
 * Returns a cached, reference-stable array of telemetry rows.
 * Re-allocated ONLY when the underlying dataset mutates.
 */
export const selectRows = (store: TelemetryStore) => store.getRowsArray();

/**
 * Returns the latest stream statistics.
 */
export const selectStats = (store: TelemetryStore) => store.getState().statistics;

/**
 * Returns the current pause status of the state engine.
 */
export const selectIsPaused = (store: TelemetryStore) => store.getState().isPaused;

/**
 * Returns the active stream connection status.
 */
export const selectConnectionStatus = (store: TelemetryStore) => store.getState().connectionStatus;

/**
 * Returns the timestamp of the last store update.
 */
export const selectLastUpdated = (store: TelemetryStore) => store.getState().lastUpdated;

// ==========================================
// Processed Rows Selector (FEAS Layer 8)
// ==========================================

let lastRows: TelemetryRow[] = [];
let lastFiltersJSON = '';
let lastSearchQuery = '';
let lastSortsJSON = '';
let cachedProcessedRows: TelemetryRow[] = [];

/**
 * Returns a filtered, searched, and sorted dataset based on current UI store configuration.
 * Memoized to prevent re-filtering or re-sorting when state remains unchanged.
 */
export const selectProcessedRows = (
  telemetryStore: TelemetryStore,
  uiStore: UIStore
): TelemetryRow[] => {
  const rows = telemetryStore.getRowsArray();
  const uiState = uiStore.getState();
  const filters = uiState.filters;
  const searchQuery = uiState.searchQuery;
  const sorts = uiState.sorts;

  const filtersJSON = JSON.stringify(filters);
  const sortsJSON = JSON.stringify(sorts);

  if (
    rows === lastRows &&
    filtersJSON === lastFiltersJSON &&
    searchQuery === lastSearchQuery &&
    sortsJSON === lastSortsJSON
  ) {
    return cachedProcessedRows;
  }

  // Update cache keys
  lastRows = rows;
  lastFiltersJSON = filtersJSON;
  lastSearchQuery = searchQuery;
  lastSortsJSON = sortsJSON;

  // Compute processed rows
  let result = rows;
  result = filteringEngine.filter(result, filters);
  result = searchEngine.search(result, searchQuery);
  result = sortingEngine.sort(result, sorts);
  cachedProcessedRows = result;

  return cachedProcessedRows;
};

// ==========================================
// Analytics Store Selectors (FEAS Layer 8)
// ==========================================

/**
 * Returns the complete snapshot of the Analytics store state.
 */
export const selectAnalyticsState = (store: AnalyticsStore) => store.getState();

/**
 * Returns cumulative revenue calculations.
 */
export const selectTotalRevenue = (store: AnalyticsStore) => store.getState().totalRevenue;

/**
 * Returns aggregated count of log statuses (info, success, warn).
 */
export const selectStatusCounts = (store: AnalyticsStore) => store.getState().statusCounts;

/**
 * Returns aggregated count of events by country.
 */
export const selectCountryCounts = (store: AnalyticsStore) => store.getState().countryCounts;

/**
 * Returns aggregated count of events by business department.
 */
export const selectDepartmentCounts = (store: AnalyticsStore) => store.getState().departmentCounts;

// ==========================================
// Queue Manager Selectors
// ==========================================

/**
 * Returns current size of the pause buffer.
 */
export const selectPauseBufferLength = (queue: QueueManager) => queue.getPauseBufferLength();

