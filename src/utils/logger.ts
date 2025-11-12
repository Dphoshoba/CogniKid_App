export const isDebugEnabled =
  typeof process !== 'undefined' &&
  (process.env.REACT_APP_DEBUG_LOGS === 'true' || process.env.NODE_ENV === 'development');

export function debugLog(...args: unknown[]): void {
  if (isDebugEnabled) {
    // eslint-disable-next-line no-console
    console.log(...args);
  }
}

