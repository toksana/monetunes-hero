import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void): (() => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => {
    window.removeEventListener('scroll', onChange);
  };
};

/**
 * True once the page is scrolled past `threshold` pixels. Always false during
 * pre-rendering, so the header ships in its transparent state.
 */
export const useScrolled = (threshold = 0): boolean =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  );
