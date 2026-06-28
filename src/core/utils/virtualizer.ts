import type { IVirtualizer } from '../types/telemetry';

export const virtualizer: IVirtualizer = {
  calculateVisibleRange(
    scrollTop: number,
    viewportHeight: number,
    totalRows: number,
    rowHeight: number,
    overscanCount = 10
  ) {
    const visibleCount = Math.ceil(viewportHeight / rowHeight);
    const startIndex = Math.floor(scrollTop / rowHeight);
    const endIndex = Math.min(totalRows - 1, startIndex + visibleCount);

    const overscanStart = Math.max(0, startIndex - overscanCount);
    const overscanEnd = Math.min(totalRows - 1, endIndex + overscanCount);
    const offsetTop = overscanStart * rowHeight;
    const totalHeight = totalRows * rowHeight;

    return {
      startIndex,
      endIndex,
      overscanStart,
      overscanEnd,
      offsetTop,
      totalHeight
    };
  }
};

// Direct export helper
export const calculateVisibleRange = virtualizer.calculateVisibleRange;
