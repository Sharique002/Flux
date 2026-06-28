import type { IAnalyticsStore, AnalyticsStoreState, TelemetryRow } from '../types/telemetry';

export class AnalyticsStore implements IAnalyticsStore {
  private state: AnalyticsStoreState;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.state = {
      totalRevenue: 0,
      statusCounts: { info: 0, success: 0, warn: 0 },
      countryCounts: {},
      departmentCounts: {},
      lastUpdated: Date.now()
    };
  }

  public getState(): AnalyticsStoreState {
    return this.state;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public processBatch(rows: TelemetryRow[]): void {
    if (rows.length === 0) return;

    let totalRevenue = this.state.totalRevenue;
    const statusCounts = { ...this.state.statusCounts };
    const countryCounts = { ...this.state.countryCounts };
    const departmentCounts = { ...this.state.departmentCounts };

    for (const row of rows) {
      if (row.status in statusCounts) {
        statusCounts[row.status]++;
      } else {
        statusCounts.info++;
      }

      if (row.revenue) {
        totalRevenue += row.revenue;
      }

      const country = row.country || 'UNKNOWN';
      countryCounts[country] = (countryCounts[country] || 0) + 1;

      const dept = row.department || 'UNKNOWN';
      departmentCounts[dept] = (departmentCounts[dept] || 0) + 1;
    }

    this.state = {
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      statusCounts,
      countryCounts,
      departmentCounts,
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  public clear(): void {
    this.state = {
      totalRevenue: 0,
      statusCounts: { info: 0, success: 0, warn: 0 },
      countryCounts: {},
      departmentCounts: {},
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  private emitChange(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (error) {
        console.error('AnalyticsStore Listener error:', error);
      }
    }
  }
}
