import React, { memo } from 'react';

interface VirtualViewportProps {
  readonly totalHeight: number;
  readonly children: React.ReactNode;
}

/**
 * FEAS Layer: Virtualization Container
 * Renders the relative container sizing the scroll viewport spacer.
 */
export const VirtualViewport = memo(function VirtualViewport({
  totalHeight,
  children
}: VirtualViewportProps) {
  return (
    <div 
      className="virtual-viewport-container"
      style={{
        position: 'relative',
        width: '100%',
        height: `${totalHeight}px`,
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {children}
    </div>
  );
});
