import type { CSSProperties, ReactNode } from 'react';

import { cn } from '~/lib/cn';
import { revealDelay } from '~/lib/motion';

interface RevealProps {
  /** Position in the stagger sequence (0 = first). */
  order: number;
  className?: string;
  children: ReactNode;
}

/**
 * CSS-only entrance (fade + rise). Runs from the first paint of the
 * pre-rendered HTML, without waiting for hydration, and only when the user
 * has not asked for reduced motion. Do not wrap the LCP element (the h1).
 */
export const Reveal = ({ order, className, children }: RevealProps) => (
  <div
    className={cn('motion-safe:animate-reveal', className)}
    style={{ '--reveal-delay': revealDelay(order) } as CSSProperties}
  >
    {children}
  </div>
);
