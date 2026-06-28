import type { TelemetryRow, FilterState } from '../../types/telemetry';

/**
 * FEAS Volume 4: Filtering Engine
 * Complexity: O(n)
 */
export const filteringEngine = {
  filter(rows: TelemetryRow[], filters: FilterState): TelemetryRow[] {
    const hasStatusFilter = filters.status && filters.status.length > 0;
    const hasCountryFilter = filters.country && filters.country.length > 0;
    const hasDepartmentFilter = filters.department && filters.department.length > 0;

    if (!hasStatusFilter && !hasCountryFilter && !hasDepartmentFilter) {
      return rows;
    }

    const statusSet = hasStatusFilter ? new Set(filters.status.map(s => s.toLowerCase())) : null;
    const countrySet = hasCountryFilter ? new Set(filters.country.map(c => c.toLowerCase())) : null;
    const departmentSet = hasDepartmentFilter ? new Set(filters.department.map(d => d.toLowerCase())) : null;

    return rows.filter((row) => {
      // 1. Status list check
      if (statusSet && !statusSet.has(row.status.toLowerCase())) {
        return false;
      }

      // 2. Country list check
      if (countrySet && !countrySet.has(row.country.toLowerCase())) {
        return false;
      }

      // 3. Department list check
      if (departmentSet && !departmentSet.has(row.department.toLowerCase())) {
        return false;
      }

      return true;
    });
  }
};
