type LogLevel = 'INFO' | 'WARN' | 'ERROR';

interface SystemLog {
  timestamp: string;
  level: LogLevel;
  event: string;
  message: string;
  meta?: Record<string, unknown>;
}

/**
 * FEAS Volume 5: Structured Logging Engine
 * Prevents ad-hoc console.log leaks, ensuring all runtime logs are formatted.
 */
export const logger = {
  log(level: LogLevel, event: string, message: string, meta?: Record<string, unknown>) {
    const entry: SystemLog = {
      timestamp: new Date().toISOString(),
      level,
      event,
      message,
      meta
    };
    // Use stdout console.warn/info patterns for explicit audit visibility
    console.warn(`[FLUX_${level}] [${event}] ${message}`, JSON.stringify(entry));
  },

  info(event: string, message: string, meta?: Record<string, unknown>) {
    this.log('INFO', event, message, meta);
  },

  warn(event: string, message: string, meta?: Record<string, unknown>) {
    this.log('WARN', event, message, meta);
  },

  error(event: string, message: string, meta?: Record<string, unknown>) {
    this.log('ERROR', event, message, meta);
  }
};
