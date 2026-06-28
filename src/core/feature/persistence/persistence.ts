const STORAGE_PREFIX = 'flux_config_v1_';

export const persistence = {
  save<T>(key: string, data: T): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      let serializedData: unknown = data;
      // Convert Set to Array for JSON serialization
      if (data instanceof Set) {
        serializedData = Array.from(data);
      }
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(serializedData));
    } catch (e) {
      console.error(`Persistence Error: Failed to save config key "${key}"`, e);
    }
  },

  load<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined' || !window.localStorage) return defaultValue;
    try {
      const dataStr = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (dataStr === null) return defaultValue;
      
      const parsed = JSON.parse(dataStr);
      // Restore Set structure if default value is a Set
      if (defaultValue instanceof Set && Array.isArray(parsed)) {
        return new Set(parsed) as unknown as T;
      }
      
      return parsed as T;
    } catch (e) {
      console.warn(`Persistence Warning: Failed to load config key "${key}", reverting to default`, e);
      try {
        window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
      } catch (clearErr) {
        console.error(`Failed to clear corrupted key "${key}"`, clearErr);
      }
      return defaultValue;
    }
  },

  clear(key: string): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
  }
};
