import type { IBatchProcessor, IncomingBatch, TelemetryRow } from '../types/telemetry';

export class BatchProcessor implements IBatchProcessor {
  private rowCounter = 0;
  private quarantinedRows: unknown[] = [];

  public processBatch(batch: IncomingBatch): TelemetryRow[] {
    const processedRows: TelemetryRow[] = [];
    const timestamp = batch.timestamp || Date.now();

    for (const rawRow of batch.data) {
      // 1. Validation: Quarantine rows missing critical fields
      if (!rawRow.agent || !rawRow.message) {
        this.quarantinedRows.push({
          raw: rawRow,
          reason: 'Missing agent or message field',
          quarantinedAt: Date.now()
        });
        continue;
      }

      // 2. Normalization & Casing
      let normalizedStatus: 'info' | 'success' | 'warn' = 'info';
      const statusInput = String(rawRow.status).toLowerCase();
      if (statusInput === 'success' || statusInput === 'info' || statusInput === 'warn') {
        normalizedStatus = statusInput;
      } else {
        // Log status anomaly and default to info
        this.quarantinedRows.push({
          raw: rawRow,
          reason: `Invalid status "${rawRow.status}" defaulted to "info"`,
          quarantinedAt: Date.now()
        });
      }

      const metricValue = typeof rawRow.metricValue === 'number' && !isNaN(rawRow.metricValue)
        ? Math.round(rawRow.metricValue * 100) / 100
        : undefined;

      const revenue = typeof rawRow.revenue === 'number' && !isNaN(rawRow.revenue)
        ? Math.round(rawRow.revenue * 100) / 100
        : 0.0;

      const country = rawRow.country ? String(rawRow.country).toUpperCase().trim() : 'US';
      const department = rawRow.department ? String(rawRow.department).trim() : 'Engineering';

      // 3. Timestamp formatting
      const rowTimestamp = rawRow.timestamp || timestamp;
      const date = new Date(rowTimestamp);
      const timeStr = date.toTimeString().split(' ')[0]; // "HH:MM:SS"

      // 4. UID Generation
      this.rowCounter = (this.rowCounter + 1) % 1000000;
      const internal_uid = rawRow.id || `${rowTimestamp}-${rawRow.agent.replace(/\s+/g, '_')}-${this.rowCounter}`;

      const processedRow: TelemetryRow = {
        internal_uid,
        timestamp: rowTimestamp,
        timeStr,
        agent: String(rawRow.agent),
        status: normalizedStatus,
        message: String(rawRow.message),
        metricValue,
        country,
        department,
        revenue
      };

      processedRows.push(processedRow);
    }

    return processedRows;
  }

  public getQuarantineCount(): number {
    return this.quarantinedRows.length;
  }

  public getQuarantinedRows(): unknown[] {
    return this.quarantinedRows;
  }

  public clearQuarantine(): void {
    this.quarantinedRows = [];
  }
}
