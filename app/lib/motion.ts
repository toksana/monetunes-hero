/**
 * Motion tokens for JS-driven animations. Mirrors the CSS tokens in
 * app/app.css (--ease-out-brand and the duration-fast/base/slow utilities),
 * which motion cannot read.
 */

export const EASE_OUT_BRAND = [0.2, 0.8, 0.2, 1] as const;

/** Seconds. */
export const DURATION = { fast: 0.12, base: 0.2, slow: 0.4 } as const;

/** Delay step between staggered entrance items, in ms. */
export const REVEAL_STAGGER_MS = 80;

/** CSS animation-delay for the n-th staggered item (0-based). */
export const revealDelay = (index: number): string =>
  `${Math.max(0, Math.floor(index)) * REVEAL_STAGGER_MS}ms`;

export interface PulseTiming {
  /** Seconds a pulse takes to travel a rail. */
  duration: number;
  /** Seconds before the first pulse. */
  delay: number;
  /** Seconds between two pulses on the same rail. */
  repeatDelay: number;
}

export const PULSE = {
  minDuration: 1.8,
  maxDuration: 3,
  maxDelay: 2.4,
  repeatDelay: 1.2,
} as const;

const GOLDEN_RATIO_CONJUGATE = 0.618_033_988_75;

/** Low-discrepancy sequence in [0, 1): evenly spread, never repeats, no randomness. */
const spread = (index: number, seed: number): number => (seed + index * GOLDEN_RATIO_CONJUGATE) % 1;

/**
 * Timing for each rail's pulse. Deterministic (same output on server and
 * client, so no hydration mismatch) but irregular enough that pulses do not
 * march in lockstep.
 */
export const pulseSchedule = (count: number): PulseTiming[] =>
  Array.from({ length: Math.max(0, count) }, (_, index) => ({
    duration: PULSE.minDuration + spread(index, 0.37) * (PULSE.maxDuration - PULSE.minDuration),
    delay: spread(index, 0) * PULSE.maxDelay,
    repeatDelay: PULSE.repeatDelay,
  }));

/**
 * Timing for the ring that flashes on the hub when a pulse lands: it starts
 * when the pulse arrives and repeats with the same period as the pulse.
 */
export const landingTiming = (pulse: PulseTiming, ringDuration: number): PulseTiming => ({
  duration: ringDuration,
  delay: pulse.delay + pulse.duration,
  repeatDelay: Math.max(0, pulse.duration + pulse.repeatDelay - ringDuration),
});
