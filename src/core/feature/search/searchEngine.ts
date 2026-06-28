import type { TelemetryRow } from '../../types/telemetry';

/**
 * FEAS Volume 4: Fuzzy Search Engine
 * Complexity: O(n)
 */
export const searchEngine = {
  search(rows: TelemetryRow[], query: string): TelemetryRow[] {
    // Normalize query string (trim and compress whitespace)
    const cleanQuery = query.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!cleanQuery) return rows;

    return rows.filter((row) => {
      const messageMatch = row.message && row.message.toLowerCase().includes(cleanQuery);
      const agentMatch = row.agent && row.agent.toLowerCase().includes(cleanQuery);
      const countryMatch = row.country && row.country.toLowerCase().includes(cleanQuery);
      const departmentMatch = row.department && row.department.toLowerCase().includes(cleanQuery);

      return messageMatch || agentMatch || countryMatch || departmentMatch;
    });
  }
};
