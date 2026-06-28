import { useState, useEffect, useCallback } from 'react';
import { uiStore, streamController, telemetryStore, analyticsStore } from '../index';
import { 
  useUISearchQuery, 
  useUIFilters, 
  useTelemetryIsPaused, 
  useTelemetryConnectionStatus,
  useAnalyticsCountryCounts,
  useAnalyticsDepartmentCounts,
  usePauseBufferLength
} from '../hooks/useTelemetry';
import { Search, Play, Pause, BarChart2, Trash2, SlidersHorizontal, X, Download } from 'lucide-react';
import { selectProcessedRows } from '../selectors/telemetrySelectors';
import { exportToCSV } from '../utils/csvExport';

interface TelemetryToolbarProps {
  readonly onOpenAnalytics: () => void;
}

/**
 * FEAS Volume 4: TelemetryToolbar Component
 * Handles search debouncing, play/pause toggles, filters selection, and actions dispatch.
 */
export function TelemetryToolbar({ onOpenAnalytics }: TelemetryToolbarProps) {
  const searchQuery = useUISearchQuery();
  const filters = useUIFilters();
  const isPaused = useTelemetryIsPaused();
  const connection = useTelemetryConnectionStatus();
  
  const countryCounts = useAnalyticsCountryCounts();
  const departmentCounts = useAnalyticsDepartmentCounts();
  const bufferLength = usePauseBufferLength();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'warn' } | null>(null);

  // Automatically clear toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleExport = useCallback(() => {
    if (isExporting) return;

    // Get the active processed dataset from the memoized selector
    const activeRows = selectProcessedRows(telemetryStore, uiStore);

    exportToCSV(activeRows, {
      onPrepare: () => {
        setIsExporting(true);
        setToast({ message: 'Preparing snapshot...', type: 'info' });
      },
      onSuccess: () => {
        setIsExporting(false);
        setToast({ message: 'Snapshot downloaded successfully.', type: 'success' });
      },
      onEmpty: () => {
        setIsExporting(false);
        setToast({ message: 'Nothing to export.', type: 'warn' });
      }
    });
  }, [isExporting]);

  // Global Keyboard Shortcut: Ctrl + Shift + E (Bounty Task 3)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        handleExport();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [handleExport]);

  // Debounce search query input by 250ms (FEAS Volume 4)
  useEffect(() => {
    const timer = setTimeout(() => {
      uiStore.setSearchQuery(localSearch);
    }, 250);
    return () => clearTimeout(timer);
  }, [localSearch]);

  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setLocalSearch(searchQuery);
  }

  const handlePauseToggle = useCallback(() => {
    if (isPaused) {
      streamController.resume();
    } else {
      streamController.pause();
    }
  }, [isPaused]);

  const handleClearAll = useCallback(() => {
    telemetryStore.clear();
    analyticsStore.clear();
    uiStore.clearSelection();
  }, []);

  const handleStatusToggle = useCallback((status: string) => {
    uiStore.toggleFilter('status', status);
  }, []);

  const handleCountryToggle = useCallback((country: string) => {
    uiStore.toggleFilter('country', country);
  }, []);

  const handleDeptToggle = useCallback((dept: string) => {
    uiStore.toggleFilter('department', dept);
  }, []);

  const countriesList = Object.keys(countryCounts).sort();
  const departmentsList = Object.keys(departmentCounts).sort();
  const activeFiltersCount = filters.status.length + filters.country.length + filters.department.length;

  return (
    <div 
      className="telemetry-toolbar-container"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        backgroundColor: 'rgba(10, 22, 29, 0.7)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      {/* Left Block: Search and Filter Dropdown toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 300px', minWidth: '260px' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '320px' }}>
          <Search size={14} style={{ position: 'absolute', left: '0.65rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
          <input 
            type="text"
            placeholder="Fuzzy search logs (e.g. SysHook, US)..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            style={{
              width: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.25)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '0.5rem',
              padding: '0.4rem 0.5rem 0.4rem 1.8rem',
              color: 'var(--white)',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-sans)',
              outline: 'none',
              transition: 'border-color 150ms ease'
            }}
          />
          {localSearch && (
            <button 
              onClick={() => setLocalSearch('')}
              style={{
                position: 'absolute',
                right: '0.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                padding: '0.2rem'
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Sliders filter button */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowFiltersDropdown(!showFiltersDropdown)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              backgroundColor: activeFiltersCount > 0 ? 'rgba(255, 200, 1, 0.1)' : 'rgba(255,255,255,0.03)',
              border: '1px solid ' + (activeFiltersCount > 0 ? 'var(--accent-color)' : 'rgba(255,255,255,0.08)'),
              borderRadius: '0.5rem',
              padding: '0.4rem 0.65rem',
              color: activeFiltersCount > 0 ? 'var(--accent-color)' : 'rgba(255,255,255,0.6)',
              fontSize: '0.72rem',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 120ms ease'
            }}
          >
            <SlidersHorizontal size={12} />
            Filters
            {activeFiltersCount > 0 && (
              <span style={{
                backgroundColor: 'var(--accent-color)',
                color: 'var(--dark-color)',
                borderRadius: '50%',
                width: '14px',
                height: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.6rem',
                fontWeight: 800
              }}>
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Filters Dropdown Overlay */}
          {showFiltersDropdown && (
            <div 
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                marginTop: '0.4rem',
                zIndex: 100,
                width: '320px',
                backgroundColor: 'rgba(12, 24, 31, 0.98)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'rgba(255,255,255,0.5)' }}>FILTER SETTINGS</span>
                {activeFiltersCount > 0 && (
                  <button 
                    onClick={() => uiStore.clearFilters()}
                    style={{ background: 'none', border: 'none', color: 'var(--highlight-color)', cursor: 'pointer', fontSize: '0.65rem', fontWeight: 600 }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Status Section */}
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Status</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {['info', 'success', 'warn'].map((status) => {
                    const isChecked = filters.status.includes(status);
                    return (
                      <button
                        key={status}
                        onClick={() => handleStatusToggle(status)}
                        style={{
                          backgroundColor: isChecked ? 'rgba(255,255,255,0.08)' : 'transparent',
                          border: '1px solid ' + (isChecked ? 'var(--accent-color)' : 'rgba(255,255,255,0.06)'),
                          borderRadius: '0.35rem',
                          padding: '0.25rem 0.5rem',
                          color: isChecked ? 'var(--white)' : 'rgba(255,255,255,0.5)',
                          fontSize: '0.65rem',
                          cursor: 'pointer',
                          textTransform: 'capitalize'
                        }}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Region Section */}
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Region</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', maxHeight: '70px', overflowY: 'auto' }}>
                  {countriesList.length === 0 ? <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)' }}>None available</span> : 
                    countriesList.map((country) => {
                      const isChecked = filters.country.includes(country);
                      return (
                        <button
                          key={country}
                          onClick={() => handleCountryToggle(country)}
                          style={{
                            backgroundColor: isChecked ? 'rgba(255,255,255,0.08)' : 'transparent',
                            border: '1px solid ' + (isChecked ? 'var(--accent-color)' : 'rgba(255,255,255,0.06)'),
                            borderRadius: '0.35rem',
                            padding: '0.2rem 0.4rem',
                            color: isChecked ? 'var(--white)' : 'rgba(255,255,255,0.5)',
                            fontSize: '0.65rem',
                            cursor: 'pointer'
                          }}
                        >
                          {country}
                        </button>
                      );
                    })
                  }
                </div>
              </div>

              {/* Department Section */}
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Department</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', maxHeight: '75px', overflowY: 'auto' }}>
                  {departmentsList.length === 0 ? <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)' }}>None available</span> : 
                    departmentsList.map((dept) => {
                      const isChecked = filters.department.includes(dept);
                      return (
                        <button
                          key={dept}
                          onClick={() => handleDeptToggle(dept)}
                          style={{
                            backgroundColor: isChecked ? 'rgba(255,255,255,0.08)' : 'transparent',
                            border: '1px solid ' + (isChecked ? 'var(--accent-color)' : 'rgba(255,255,255,0.06)'),
                            borderRadius: '0.35rem',
                            padding: '0.2rem 0.4rem',
                            color: isChecked ? 'var(--white)' : 'rgba(255,255,255,0.5)',
                            fontSize: '0.65rem',
                            cursor: 'pointer'
                          }}
                        >
                          {dept}
                        </button>
                      );
                    })
                  }
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Block: Play/Pause, Analytics, Clear */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {/* Play/Pause Button */}
        <button
          onClick={handlePauseToggle}
          disabled={connection === 'disconnected'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: isPaused ? 'rgba(255, 153, 50, 0.1)' : 'rgba(17, 76, 90, 0.2)',
            border: '1px solid ' + (isPaused ? 'var(--highlight-color)' : 'var(--primary-color)'),
            borderRadius: '0.5rem',
            padding: '0.4rem 0.75rem',
            color: isPaused ? 'var(--highlight-color)' : '#4ade80',
            fontSize: '0.72rem',
            cursor: connection === 'disconnected' ? 'not-allowed' : 'pointer',
            fontWeight: 700,
            opacity: connection === 'disconnected' ? 0.4 : 1,
            transition: 'all 120ms ease'
          }}
        >
          {isPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
          {isPaused ? 'Resume Stream' : 'Pause Stream'}
          {isPaused && bufferLength > 0 && (
            <span style={{
              backgroundColor: 'var(--highlight-color)',
              color: 'var(--dark-color)',
              borderRadius: '0.25rem',
              padding: '0.05rem 0.25rem',
              fontSize: '0.6rem',
              fontWeight: 800
            }}>
              +{bufferLength}
            </span>
          )}
        </button>

        {/* Export Snapshot Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: isExporting ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.04)',
            border: '1px solid ' + (isExporting ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.1)'),
            borderRadius: '0.5rem',
            padding: '0.4rem 0.75rem',
            color: isExporting ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.72rem',
            cursor: isExporting ? 'not-allowed' : 'pointer',
            fontWeight: 700,
            transition: 'all 120ms ease',
            outline: 'none'
          }}
          title="Export Active Dataset to CSV (Ctrl+Shift+E)"
        >
          <Download size={12} />
          Export Snapshot
        </button>

        {/* Analytics Overlay Toggle (Available only when PAUSED - FEAS Vol 4) */}
        <button
          onClick={onOpenAnalytics}
          disabled={!isPaused}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: isPaused ? 'rgba(255, 200, 1, 0.1)' : 'rgba(255,255,255,0.02)',
            border: '1px solid ' + (isPaused ? 'var(--accent-color)' : 'rgba(255,255,255,0.05)'),
            borderRadius: '0.5rem',
            padding: '0.4rem 0.75rem',
            color: isPaused ? 'var(--accent-color)' : 'rgba(255,255,255,0.25)',
            fontSize: '0.72rem',
            cursor: !isPaused ? 'not-allowed' : 'pointer',
            fontWeight: 700,
            opacity: !isPaused ? 0.45 : 1,
            transition: 'all 120ms ease'
          }}
        >
          <BarChart2 size={12} />
          View Analytics
        </button>

        {/* Clear Telemetry Button */}
        <button
          onClick={handleClearAll}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(248, 113, 113, 0.05)',
            border: '1px solid rgba(248, 113, 113, 0.15)',
            borderRadius: '0.5rem',
            padding: '0.4rem',
            color: '#f87171',
            cursor: 'pointer',
            transition: 'all 120ms ease'
          }}
          title="Clear Console Logs"
        >
          <Trash2 size={12} />
        </button>
      </div>
      {/* Toast Notification (Bounty Task 3) */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 9999,
            backgroundColor: 'rgba(12, 24, 31, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '0.5rem',
            padding: '0.75rem 1.25rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(255, 200, 1, 0.1)',
            color: 'var(--white)',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            animation: 'fadeInUp 200ms ease-out',
            transition: 'all 200ms ease',
            pointerEvents: 'none'
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: toast.type === 'success' ? '#4ade80' : toast.type === 'warn' ? '#f87171' : 'var(--highlight-color)',
              boxShadow: `0 0 8px ${toast.type === 'success' ? '#4ade80' : toast.type === 'warn' ? '#f87171' : 'var(--highlight-color)'}`
            }}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
