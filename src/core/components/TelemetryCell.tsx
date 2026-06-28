import { memo } from 'react';
import type { ICellRendererProps } from '../types/telemetry';

export const TelemetryCell = memo(function TelemetryCell({
  value,
  type
}: ICellRendererProps) {
  
  switch (type) {
    case 'status': {
      const statusVal = String(value).toLowerCase();
      return (
        <span className={`log-badge log-badge-${statusVal}`}>
          {statusVal}
        </span>
      );
    }

    case 'time':
      return <span className="log-time">{String(value)}</span>;

    case 'agent':
      return <span className="log-agent">[{String(value)}]</span>;

    case 'message':
      return <span className="log-txt" title={String(value)}>{String(value)}</span>;

    case 'metric': {
      const numVal = Number(value);
      if (isNaN(numVal)) return <span style={{ opacity: 0.3 }}>-</span>;
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', width: '2.5rem', textAlign: 'right' }}>
            {numVal.toFixed(1)}%
          </span>
          <div style={{
            flex: 1,
            height: '4px',
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${Math.min(100, Math.max(0, numVal))}%`,
              backgroundColor: numVal > 85 ? 'var(--highlight-color)' : 'var(--accent-color)',
              borderRadius: '2px'
            }} />
          </div>
        </div>
      );
    }

    case 'country':
      return (
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          padding: '0.15rem 0.35rem',
          backgroundColor: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '0.25rem',
          color: 'rgba(255,255,255,0.7)',
          letterSpacing: '0.02em'
        }}>
          {String(value)}
        </span>
      );

    case 'department':
      return (
        <span style={{
          fontSize: '0.72rem',
          color: 'rgba(255,255,255,0.5)',
          textTransform: 'uppercase',
          letterSpacing: '0.03em',
          fontWeight: 500
        }}>
          {String(value)}
        </span>
      );

    case 'revenue': {
      const revVal = Number(value);
      if (isNaN(revVal) || revVal === 0) return <span style={{ opacity: 0.25 }}>-</span>;
      return (
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          color: 'var(--accent-color)',
          fontSize: '0.75rem'
        }}>
          ${revVal.toFixed(2)}
        </span>
      );
    }

    default:
      return <span>{String(value)}</span>;
  }
});
