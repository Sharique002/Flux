import React, { useState, useEffect, useRef, useLayoutEffect, useCallback, useMemo } from 'react';
import { 
  useTelemetryRows, 
  useUISearchQuery, 
  useUIFilters, 
  useUISorts, 
  useUISelectedIds 
} from '../hooks/useTelemetry';
import { uiStore, streamController, telemetryStore } from '../index';
import { VirtualViewport } from './VirtualViewport';
import { VirtualRow } from './VirtualRow';
import { calculateVisibleRange } from '../utils/virtualizer';
import { selectProcessedRows } from '../selectors/telemetrySelectors';

const perf = typeof window !== 'undefined' ? window.performance : null;

/**
 * FEAS Volume 3 & 4: TelemetryGrid Component
 * Maps, filters, searches, and sorts telemetry streams before rendering index slots.
 * Implements keyboard shortcuts (/ focus search, SPACE pause/resume, arrow row selections).
 */
export function TelemetryGrid() {
  const rows = useTelemetryRows();
  const searchQuery = useUISearchQuery();
  const filters = useUIFilters();
  const sorts = useUISorts();
  const selectedIds = useUISelectedIds();

  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(400); 
  const [activeSelectIndex, setActiveSelectIndex] = useState<number | null>(null);

  const rowHeight = 40;
  const overscanCount = 10;
  
  const lastRenderTimeRef = useRef(0);
  const renderStartTime = perf ? perf.now() : 0;

  // useLayoutEffect moved to the end of the component to resolve closures and hoisting issues

  // Track resizing viewport dimensions
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    setViewportHeight(element.clientHeight);

    const resizeObserver = new ResizeObserver(() => {
      setViewportHeight(element.clientHeight);
    });

    resizeObserver.observe(element);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Global Keyboard Shortcuts (FEAS Volume 4)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement?.tagName;
      if (activeEl === 'INPUT' || activeEl === 'TEXTAREA') return;

      // 1. "/" focuses search input
      if (e.key === '/') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Fuzzy search"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
      
      // 2. "Space" toggles play/pause state
      if (e.key === ' ') {
        e.preventDefault();
        if (streamController.isPaused()) {
          streamController.resume();
        } else {
          streamController.pause();
        }
      }
    };
    
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  const handleScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(event.currentTarget.scrollTop);
  }, []);

  // FEAS Volume 4: Telemetry Interaction Pipeline (Filter -> Fuzzy Search -> Stable Sort)
  const processedRows = useMemo(() => {
    // Reference reactive dependencies to satisfy ESLint and TypeScript compilation checks
    void { rows, filters, searchQuery, sorts };
    return selectProcessedRows(telemetryStore, uiStore);
  }, [rows, filters, searchQuery, sorts]);

  // Keep selection index aligned if processed dataset size changes
  if (activeSelectIndex !== null && activeSelectIndex >= processedRows.length) {
    setActiveSelectIndex(processedRows.length > 0 ? processedRows.length - 1 : null);
  }

  // Compute virtualization measurements on processed rows
  const {
    overscanStart,
    overscanEnd,
    totalHeight
  } = calculateVisibleRange(scrollTop, viewportHeight, processedRows.length, rowHeight, overscanCount);

  const scrollToIndex = useCallback((index: number) => {
    const element = containerRef.current;
    if (!element) return;

    const rowTop = index * rowHeight;
    const rowBottom = rowTop + rowHeight;
    const currentScrollTop = element.scrollTop;
    const currentScrollBottom = currentScrollTop + viewportHeight;

    if (rowTop < currentScrollTop) {
      element.scrollTop = rowTop;
    } else if (rowBottom > currentScrollBottom) {
      element.scrollTop = rowBottom - viewportHeight;
    }
  }, [viewportHeight]);

  // Keyboard Selection Navigation inside TelemetryGrid
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (processedRows.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveSelectIndex((prev) => {
        const next = prev === null ? 0 : Math.min(processedRows.length - 1, prev + 1);
        setTimeout(() => scrollToIndex(next), 0);
        
        const row = processedRows[next];
        if (row) {
          uiStore.clearSelection();
          uiStore.toggleSelectRow(row.internal_uid);
        }
        return next;
      });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveSelectIndex((prev) => {
        const next = prev === null ? 0 : Math.max(0, prev - 1);
        setTimeout(() => scrollToIndex(next), 0);
        
        const row = processedRows[next];
        if (row) {
          uiStore.clearSelection();
          uiStore.toggleSelectRow(row.internal_uid);
        }
        return next;
      });
    }
  };

  const handleRowClick = useCallback((index: number, uid: string) => {
    setActiveSelectIndex(index);
    uiStore.clearSelection();
    uiStore.toggleSelectRow(uid);
  }, []);

  const handleSortToggle = (key: string, event: React.MouseEvent) => {
    uiStore.toggleSort(key, event.shiftKey);
  };

  const getSortIndicator = (key: string) => {
    const descriptor = sorts.find((s: { key: string }) => s.key === key);
    if (!descriptor) return '';
    return descriptor.direction === 'asc' ? ' ▲' : ' ▼';
  };

  // Map visible window of processed rows into DOM
  const visibleRowsJSX: React.ReactNode[] = [];
  for (let i = overscanStart; i <= overscanEnd; i++) {
    const row = processedRows[i];
    if (row) {
      visibleRowsJSX.push(
        <VirtualRow
          key={row.internal_uid}
          row={row}
          index={i}
          isSelected={selectedIds.has(row.internal_uid)}
          onClick={() => handleRowClick(i, row.internal_uid)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: `${rowHeight}px`,
            transform: `translateY(${i * rowHeight}px)`
          }}
        />
      );
    }
  }

  useLayoutEffect(() => {
    const renderTime = (perf ? perf.now() : 0) - renderStartTime;
    lastRenderTimeRef.current = renderTime;

    if (typeof window !== 'undefined') {
      (window as unknown as { __fluxDiagnostics: unknown }).__fluxDiagnostics = {
        visibleRowsCount: visibleRowsJSX.length,
        totalRowsCount: rows.length,
        domRowCount: visibleRowsJSX.length,
        renderTimeMs: renderTime,
        scrollTop,
        viewportHeight
      };
    }
  });

  return (
    <div 
      className="telemetry-grid-wrapper"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--dark-dark)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '0.75rem',
        overflow: 'hidden'
      }}
    >
      {/* Grid Sticky Header (Sorting triggers - Shift+Click support) */}
      <div 
        className="telemetry-grid-header"
        style={{
          display: 'grid',
          gridTemplateColumns: '75px 115px 75px 1fr 120px 50px 105px 75px',
          alignItems: 'center',
          padding: '0.75rem 0.75rem',
          backgroundColor: '#0a161d',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          fontWeight: 700,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'rgba(255, 255, 255, 0.4)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          userSelect: 'none'
        }}
        role="row"
      >
        <div onClick={(e) => handleSortToggle('timestamp', e)} style={{ cursor: 'pointer' }}>Time{getSortIndicator('timestamp')}</div>
        <div onClick={(e) => handleSortToggle('agent', e)} style={{ cursor: 'pointer' }}>Agent{getSortIndicator('agent')}</div>
        <div onClick={(e) => handleSortToggle('status', e)} style={{ cursor: 'pointer' }}>Status{getSortIndicator('status')}</div>
        <div onClick={(e) => handleSortToggle('message', e)} style={{ cursor: 'pointer' }}>Message{getSortIndicator('message')}</div>
        <div onClick={(e) => handleSortToggle('metricValue', e)} style={{ cursor: 'pointer' }}>Metric{getSortIndicator('metricValue')}</div>
        <div onClick={(e) => handleSortToggle('country', e)} style={{ cursor: 'pointer' }}>Region{getSortIndicator('country')}</div>
        <div onClick={(e) => handleSortToggle('department', e)} style={{ cursor: 'pointer' }}>Dept{getSortIndicator('department')}</div>
        <div onClick={(e) => handleSortToggle('revenue', e)} style={{ cursor: 'pointer' }}>Revenue{getSortIndicator('revenue')}</div>
      </div>

      {/* Scrollable grid container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label="Telemetry Grid Console"
        role="grid"
        style={{
          flex: 1,
          overflowY: 'auto',
          position: 'relative',
          outline: 'none',
          boxSizing: 'border-box'
        }}
      >
        <VirtualViewport totalHeight={totalHeight}>
          {visibleRowsJSX}
        </VirtualViewport>
      </div>
    </div>
  );
}
