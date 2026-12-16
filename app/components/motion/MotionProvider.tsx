import { LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

const loadFeatures = () => import('./features').then((module) => module.default);

/**
 * - LazyMotion + `m.*` components: motion's features load after first paint.
 *   `strict` throws if a full `motion.*` component sneaks in.
 * - reducedMotion="user": transforms stop when the OS asks for less motion;
 *   components with continuous effects also check useReducedMotion().
 */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </LazyMotion>
);
