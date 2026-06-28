import React, { memo } from 'react';
import { TelemetryCell } from './TelemetryCell';
import type { IRowRendererProps } from '../types/telemetry';

export const VirtualRow = memo(
  function VirtualRow({ row, index, style, isSelected, onClick }: IRowRendererProps) {
    const handleRowClick = () => {
      if (onClick) {
        onClick(row);
      }
    };

    const rowClassName = `log-line virtual-row-wrapper ${isSelected ? 'virtual-row-selected' : ''}`;

    const gridStyle: React.CSSProperties = {
      ...style,
      display: 'grid',
      gridTemplateColumns: '75px 115px 75px 1fr 120px 50px 105px 75px',
      alignItems: 'center',
      padding: '0 0.75rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
      boxSizing: 'border-box',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'background-color 120ms ease, border-color 120ms ease',
      backgroundColor: isSelected ? 'rgba(255, 200, 1, 0.04)' : 'transparent',
      borderColor: isSelected ? 'rgba(255, 200, 1, 0.2)' : 'rgba(255, 255, 255, 0.03)'
    };

    return (
      <div 
        className={rowClassName}
        style={gridStyle}
        onClick={handleRowClick}
        role="row"
        aria-rowindex={index + 1}
        aria-selected={isSelected}
      >
        <TelemetryCell value={row.timeStr} type="time" />
        <TelemetryCell value={row.agent} type="agent" />
        <TelemetryCell value={row.status} type="status" />
        <TelemetryCell value={row.message} type="message" />
        <TelemetryCell value={row.metricValue ?? ''} type="metric" />
        <TelemetryCell value={row.country} type="country" />
        <TelemetryCell value={row.department} type="department" />
        <TelemetryCell value={row.revenue} type="revenue" />
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Peak performance O(1) comparison avoiding deep evaluations
    return (
      prevProps.row.internal_uid === nextProps.row.internal_uid &&
      prevProps.row.timestamp === nextProps.row.timestamp &&
      prevProps.row.status === nextProps.row.status &&
      prevProps.row.message === nextProps.row.message &&
      prevProps.row.metricValue === nextProps.row.metricValue &&
      prevProps.row.revenue === nextProps.row.revenue &&
      prevProps.row.country === nextProps.row.country &&
      prevProps.row.department === nextProps.row.department &&
      prevProps.isSelected === nextProps.isSelected &&
      prevProps.index === nextProps.index &&
      prevProps.style.transform === nextProps.style.transform &&
      prevProps.style.height === nextProps.style.height
    );
  }
);
