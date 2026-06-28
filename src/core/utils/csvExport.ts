import type { TelemetryRow } from '../types/telemetry';

export interface ExportOptions {
  readonly onPrepare?: () => void;
  readonly onSuccess?: () => void;
  readonly onEmpty?: () => void;
}

/**
 * Escapes a cell value to ensure compliance with RFC 4180 CSV standards.
 * If the value contains commas, quotes, or newlines, it wraps the value in quotes
 * and escapes double quotes by doubling them.
 */
function escapeCSVValue(val: unknown): string {
  if (val === undefined || val === null) {
    return '';
  }
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Creates an immutable snapshot of the active telemetry dataset and processes
 * it into a downloadable CSV file. CSV generation is scheduled on the browser's
 * idle queue using requestIdleCallback to keep the main thread unblocked.
 */
export function exportToCSV(rows: readonly TelemetryRow[], options: ExportOptions = {}): void {
  // If the dataset is empty, notify and abort immediately
  if (rows.length === 0) {
    options.onEmpty?.();
    return;
  }

  options.onPrepare?.();

  // Create an immutable snapshot of the rows array to avoid live stream modifications
  const snapshot = Array.from(rows);

  const generateAndDownload = () => {
    // Only include visible business columns
    const headers = [
      'Time',
      'Agent',
      'Status',
      'Message',
      'Metric',
      'Region',
      'Dept',
      'Revenue'
    ];

    const lines = [headers.join(',')];

    for (const row of snapshot) {
      const line = [
        escapeCSVValue(row.timeStr),
        escapeCSVValue(row.agent),
        escapeCSVValue(row.status),
        escapeCSVValue(row.message),
        escapeCSVValue(row.metricValue !== undefined && row.metricValue !== null ? `${row.metricValue}%` : ''),
        escapeCSVValue(row.country),
        escapeCSVValue(row.department),
        escapeCSVValue(row.revenue !== undefined && row.revenue !== null && row.revenue !== 0 ? `$${row.revenue.toFixed(2)}` : '')
      ];
      lines.push(line.join(','));
    }

    // Add UTF-8 BOM (\uFEFF) to guarantee Excel loads characters and symbols correctly
    const csvContent = '\uFEFF' + lines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;

    // Generate local timestamp in format: YYYY-MM-DD_HH-mm-ss
    const now = new Date();
    const pad = (num: number): string => String(num).padStart(2, '0');
    const yyyy = now.getFullYear();
    const mm = pad(now.getMonth() + 1);
    const dd = pad(now.getDate());
    const hh = pad(now.getHours());
    const min = pad(now.getMinutes());
    const ss = pad(now.getSeconds());

    const filename = `flux_snapshot_${yyyy}-${mm}-${dd}_${hh}-${min}-${ss}.csv`;
    link.setAttribute('download', filename);

    // Append, click, and clean up anchor element
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Revoke object URL immediately to avoid memory leaks
    URL.revokeObjectURL(url);

    options.onSuccess?.();
  };

  // Schedule task using requestIdleCallback if available, otherwise setTimeout
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(() => generateAndDownload());
  } else {
    setTimeout(generateAndDownload, 0);
  }
}
