import { useEffect } from 'react';

/**
 * useDebounce - Executes a callback after a delay, useful for debouncing search/filter inputs.
 * Cancels previous executions if the callback changes before the delay completes.
 * 
 * @param callback - Function to execute after debounce delay
 * @param delay - Delay in milliseconds (default: 500ms)
 */
export function useDebounce(callback: () => void, delay: number = 500) {
  useEffect(() => {
    const timer = setTimeout(() => {
      callback();
    }, delay);

    return () => clearTimeout(timer);
  }, [callback, delay]);
}
