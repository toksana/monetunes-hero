import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge already accepts any `--color-*` token. Only the utilities
 * that are not standard Tailwind scales are registered here, so that
 * `cn('duration-fast', 'duration-slow')` keeps only the last one.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['control', 'eyebrow'],
      tracking: ['eyebrow'],
      radius: ['tile'],
      ease: ['out-brand'],
      leading: ['display'],
    },
    classGroups: {
      duration: [{ duration: ['fast', 'base', 'slow'] }],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts: the last class wins. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
