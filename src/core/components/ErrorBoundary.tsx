import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { logger } from '../utils/logger';

interface Props {
  readonly children: ReactNode;
  readonly fallbackName: string;
}

interface State {
  readonly hasError: boolean;
}

/**
 * FEAS Volume 5: Error Boundary Wrapper
 * Encapsulates components and prevents whole-app crashes while logging structured events.
 */
export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('UI_RENDER_CRASH', `Render failed in component: ${this.props.fallbackName}`, {
      errorMessage: error.message,
      componentStack: errorInfo.componentStack || ''
    });
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div 
          style={{
            padding: '1rem',
            backgroundColor: 'rgba(248, 113, 113, 0.05)',
            border: '1px dashed #f87171',
            borderRadius: '0.75rem',
            color: '#f87171',
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            margin: '0.5rem 0'
          }}
          role="alert"
        >
          [SYSTEM WARNING] Failed to render {this.props.fallbackName}. Ingestion and memory queues remain operational.
        </div>
      );
    }

    return this.props.children;
  }
}
