import type { UIStoreState, SortDescriptor, FilterState } from '../types/telemetry';
import { persistence } from '../feature/persistence/persistence';

/**
 * FEAS Layer 6: Isolated UI/Presentation Store
 * Manages selections, active filters, search inputs, multi-column sorts, and themes.
 */
export class UIStore {
  private state: UIStoreState;
  private listeners: Set<() => void> = new Set();

  constructor() {
    const defaultFilters: FilterState = { status: [], country: [], department: [] };
    const defaultSorts: SortDescriptor[] = [{ key: 'timestamp', direction: 'desc' }];
    const defaultColumnVisibility: Record<string, boolean> = {
      time: true,
      agent: true,
      status: true,
      message: true,
      metric: true,
      country: true,
      department: true,
      revenue: true
    };

    // Load persisted settings or fallback to initial defaults
    this.state = {
      searchQuery: persistence.load('searchQuery', ''),
      filters: persistence.load('filters', defaultFilters),
      sorts: persistence.load('sorts', defaultSorts),
      selectedIds: persistence.load('selectedIds', new Set<string>()),
      columnVisibility: persistence.load('columnVisibility', defaultColumnVisibility),
      theme: persistence.load('theme', 'dark'),
      lastUpdated: Date.now()
    };
  }

  public getState(): UIStoreState {
    return this.state;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setSearchQuery(query: string): void {
    if (this.state.searchQuery === query) return;
    this.state = {
      ...this.state,
      searchQuery: query
    };
    persistence.save('searchQuery', query);
    this.updateLastUpdated();
  }

  public toggleFilter(type: keyof FilterState, value: string): void {
    const activeFilters = [...this.state.filters[type]];
    const index = activeFilters.indexOf(value);
    if (index === -1) {
      activeFilters.push(value);
    } else {
      activeFilters.splice(index, 1);
    }

    this.state = {
      ...this.state,
      filters: {
        ...this.state.filters,
        [type]: activeFilters
      }
    };

    persistence.save('filters', this.state.filters);
    this.updateLastUpdated();
  }

  public clearFilters(): void {
    this.state = {
      ...this.state,
      filters: { status: [], country: [], department: [] }
    };
    persistence.save('filters', this.state.filters);
    this.updateLastUpdated();
  }

  /**
   * FEAS Volume 4: Multi-Column Sorting
   * Handles toggle (none -> asc -> desc -> none).
   * If multiSelect is true, appends columns to descriptors.
   */
  public toggleSort(key: string, multiSelect = false): void {
    const existingIndex = this.state.sorts.findIndex(s => s.key === key);
    let nextSorts = [...this.state.sorts];

    if (multiSelect) {
      if (existingIndex === -1) {
        nextSorts.push({ key, direction: 'asc' });
      } else {
        const descriptor = { ...nextSorts[existingIndex] };
        if (descriptor.direction === 'asc') {
          descriptor.direction = 'desc';
          nextSorts[existingIndex] = descriptor;
        } else {
          nextSorts.splice(existingIndex, 1);
        }
      }
    } else {
      if (existingIndex === -1) {
        nextSorts = [{ key, direction: 'asc' }];
      } else {
        const descriptor = { ...nextSorts[existingIndex] };
        if (descriptor.direction === 'asc') {
          descriptor.direction = 'desc';
          nextSorts = [descriptor];
        } else {
          nextSorts = []; // Reset sort
        }
      }
    }

    this.state = {
      ...this.state,
      sorts: nextSorts
    };

    persistence.save('sorts', this.state.sorts);
    this.updateLastUpdated();
  }

  public setColumnVisibility(key: string, visible: boolean): void {
    this.state = {
      ...this.state,
      columnVisibility: {
        ...this.state.columnVisibility,
        [key]: visible
      }
    };
    persistence.save('columnVisibility', this.state.columnVisibility);
    this.updateLastUpdated();
  }

  public toggleSelectRow(uid: string): void {
    const nextSelected = new Set(this.state.selectedIds);
    if (nextSelected.has(uid)) {
      nextSelected.delete(uid);
    } else {
      nextSelected.add(uid);
    }

    this.state = {
      ...this.state,
      selectedIds: nextSelected
    };

    persistence.save('selectedIds', this.state.selectedIds);
    this.updateLastUpdated();
  }

  public clearSelection(): void {
    this.state = {
      ...this.state,
      selectedIds: new Set<string>()
    };
    persistence.save('selectedIds', this.state.selectedIds);
    this.updateLastUpdated();
  }

  public setTheme(theme: 'dark' | 'light'): void {
    if (this.state.theme === theme) return;
    this.state = {
      ...this.state,
      theme
    };
    persistence.save('theme', theme);
    this.updateLastUpdated();
  }

  private updateLastUpdated(): void {
    this.state = {
      ...this.state,
      lastUpdated: Date.now()
    };
    this.emitChange();
  }

  private emitChange(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (e) {
        console.error('UIStore listener dispatch error:', e);
      }
    }
  }
}
