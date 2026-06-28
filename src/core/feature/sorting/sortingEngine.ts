import type { TelemetryRow, SortDescriptor } from '../../types/telemetry';

const STATUS_WEIGHTS: Record<string, number> = {
  warn: 3,
  info: 2,
  success: 1
};

/**
 * FEAS Volume 4: Stable, Multi-Column Sorting Engine
 * Complexity: O(n log n)
 */
export const sortingEngine = {
  sort(rows: TelemetryRow[], sorts: SortDescriptor[]): TelemetryRow[] {
    if (sorts.length === 0) return rows;

    // Map rows with their index to guarantee stable sorting (equal items preserve order)
    const indexedRows = rows.map((row, index) => ({ row, index }));

    const compareValues = (a: unknown, b: unknown, key: string): number => {
      // 1. Custom Status Casing Weight Sorting
      if (key === 'status') {
        const weightA = STATUS_WEIGHTS[String(a).toLowerCase()] || 0;
        const weightB = STATUS_WEIGHTS[String(b).toLowerCase()] || 0;
        return weightA - weightB;
      }

      // 2. Timestamps / Chronological sorting
      if (key === 'time' || key === 'timestamp') {
        return Number(a) - Number(b);
      }

      // 3. Numbers / Metrics / Currency Revenue
      if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
      }

      // 4. Default Case-Insensitive String localeCompare
      return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
    };

    indexedRows.sort((aItem, bItem) => {
      const a = aItem.row;
      const b = bItem.row;

      for (const sort of sorts) {
        const key = sort.key as keyof TelemetryRow;
        const valA = a[key];
        const valB = b[key];

        if (valA === undefined && valB === undefined) continue;
        if (valA === undefined) return 1;
        if (valB === undefined) return -1;

        const comparison = compareValues(valA, valB, sort.key);
        if (comparison !== 0) {
          return sort.direction === 'asc' ? comparison : -comparison;
        }
      }

      // Enforce Stable Sorting: Fallback to original order
      return aItem.index - bItem.index;
    });

    return indexedRows.map(item => item.row);
  }
};
