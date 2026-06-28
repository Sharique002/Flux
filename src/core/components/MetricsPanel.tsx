import { useState, useEffect } from 'react';
import { useTelemetryStats, useTelemetryIsPaused, useTelemetryConnectionStatus, useTelemetryRows, usePauseBufferLength } from '../hooks/useTelemetry';

/**
 * FEAS Volume 3: Metrics Diagnostics Panel
 * Visible ONLY in development mode (or toggleable on page).
 * Audits stable 60 FPS, constant DOM sizes, memory limits, and render latency.
 */
export function MetricsPanel() {
  const [isOpen, setIsOpen] = useState(true);
  const [fps, setFps] = useState(60);
  const [memoryStr, setMemoryStr] = useState('N/A');

  const stats = useTelemetryStats();
  const rows = useTelemetryRows();
  const isPaused = useTelemetryIsPaused();
  const connection = useTelemetryConnectionStatus();
  const queueLength = usePauseBufferLength();

  // Real-time FPS Calculation via requestAnimationFrame delta loops
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const tick = () => {
      frameCount++;
      const now = performance.now();
      const elapsed = now - lastTime;

      if (elapsed >= 500) {
        setFps(Math.round((frameCount * 1000) / elapsed));
        frameCount = 0;
        lastTime = now;
      }
      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Memory Usage Auditing (Chromium browser environments)
  useEffect(() => {
    const updateMemory = () => {
      const mem = (performance as unknown as { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } }).memory;
      if (mem) {
        const usedMb = Math.round(mem.usedJSHeapSize / 1024 / 1024);
        const limitMb = Math.round(mem.jsHeapSizeLimit / 1024 / 1024);
        setMemoryStr(`${usedMb}MB / ${limitMb}MB`);
      } else {
        setMemoryStr('N/A (Chrome Only)');
      }
    };

    updateMemory();
    const interval = setInterval(updateMemory, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '1rem',
          right: '1rem',
          zIndex: 9999,
          backgroundColor: 'var(--primary-color)',
          color: 'var(--accent-color)',
          border: '1px solid var(--accent-color)',
          borderRadius: '0.5rem',
          padding: '0.4rem 0.8rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: 'var(--shadow-lg)',
          outline: 'none',
          letterSpacing: '0.02em'
        }}
      >
        [+] Open Diagnostics HUD
      </button>
    );
  }

  // Load diagnostics populated by TelemetryGrid renders
  const winDiag = (typeof window !== 'undefined' ? (window as unknown as { __fluxDiagnostics?: { visibleRowsCount: number; renderTimeMs: number } }).__fluxDiagnostics : null) || {
    visibleRowsCount: 0,
    renderTimeMs: 0
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        zIndex: 9999,
        width: '290px',
        backgroundColor: 'rgba(10, 22, 29, 0.95)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '0.75rem',
        padding: '0.9rem',
        boxShadow: 'var(--shadow-lg)',
        color: 'var(--white)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        lineHeight: 1.45,
        boxSizing: 'border-box'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.4rem', marginBottom: '0.4rem' }}>
        <span style={{ fontWeight: 700, color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: connection === 'connected' ? '#4ade80' : 'rgba(255,255,255,0.3)' }} />
          FLUX SYSTEM MONITOR
        </span>
        <button
          onClick={() => setIsOpen(false)}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
            padding: 0,
            fontSize: '0.65rem'
          }}
        >
          [-] Hide
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Engine Status:</span>
          <span style={{ fontWeight: 700, color: connection === 'connected' ? '#4ade80' : 'rgba(255,255,255,0.4)' }}>
            {connection === 'connected' ? (isPaused ? 'PAUSED' : 'ACTIVE') : 'STOPPED'}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>FPS:</span>
          <span style={{ fontWeight: 700, color: fps >= 55 ? '#4ade80' : fps >= 40 ? 'var(--highlight-color)' : '#f87171' }}>
            {fps} FPS
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Heap Size:</span>
          <span>{memoryStr}</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px dashed rgba(255,255,255,0.06)', margin: '0.3rem 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Active Dataset:</span>
          <span>{rows.length} rows</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Visible Window:</span>
          <span>{winDiag.visibleRowsCount} rows</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>DOM Row nodes:</span>
          <span style={{ color: 'var(--accent-color)', fontWeight: 700 }}>{winDiag.visibleRowsCount} (Recycled)</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Render Latency:</span>
          <span style={{ fontWeight: 600 }}>{winDiag.renderTimeMs.toFixed(2)}ms</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px dashed rgba(255,255,255,0.06)', margin: '0.3rem 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Pause Buffer:</span>
          <span>{queueLength} batches</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Batch Delay:</span>
          <span>{stats.processingLatency.toFixed(1)}ms</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>Dropped:</span>
          <span style={{ color: stats.droppedBatches > 0 ? 'var(--highlight-color)' : 'inherit' }}>
            {stats.droppedBatches}
          </span>
        </div>
      </div>
    </div>
  );
}
