import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { landingTiming, PULSE, pulseSchedule, REVEAL_STAGGER_MS, revealDelay } from './motion';

describe('pulseSchedule', () => {
  it('keeps every duration and delay inside its range, for any rail count', () => {
    Array.from({ length: 20 }).forEach(() => {
      // Arrange
      const count = faker.number.int({ min: 1, max: 40 });

      // Act
      const schedule = pulseSchedule(count);

      // Assert
      expect(schedule).toHaveLength(count);
      schedule.forEach(({ duration, delay, repeatDelay }) => {
        expect(duration).toBeGreaterThanOrEqual(PULSE.minDuration);
        expect(duration).toBeLessThan(PULSE.maxDuration);
        expect(delay).toBeGreaterThanOrEqual(0);
        expect(delay).toBeLessThan(PULSE.maxDelay);
        expect(repeatDelay).toBe(PULSE.repeatDelay);
      });
    });
  });

  it('is deterministic, so server and client render the same values', () => {
    // Arrange
    const count = faker.number.int({ min: 1, max: 12 });

    // Act & Assert
    expect(pulseSchedule(count)).toEqual(pulseSchedule(count));
  });

  it('never starts two rails at the same moment', () => {
    // Arrange & Act
    const delays = pulseSchedule(6).map((timing) => timing.delay.toFixed(3));

    // Assert
    expect(new Set(delays).size).toBe(delays.length);
  });

  it('returns nothing for zero or negative counts', () => {
    // Arrange & Act & Assert
    expect(pulseSchedule(0)).toEqual([]);
    expect(pulseSchedule(-3)).toEqual([]);
  });
});

describe('revealDelay', () => {
  it('grows by one stagger step per item', () => {
    // Arrange
    const index = faker.number.int({ min: 0, max: 20 });

    // Act
    const delay = revealDelay(index);

    // Assert
    expect(delay).toBe(`${index * REVEAL_STAGGER_MS}ms`);
  });

  it('clamps negative and fractional indexes', () => {
    // Arrange & Act & Assert
    expect(revealDelay(-2)).toBe('0ms');
    expect(revealDelay(1.9)).toBe(`${REVEAL_STAGGER_MS}ms`);
  });
});

describe('landingTiming', () => {
  it('starts when the pulse arrives and repeats with the same period', () => {
    pulseSchedule(faker.number.int({ min: 1, max: 12 })).forEach((pulse) => {
      // Arrange
      const ringDuration = faker.number.float({ min: 0.2, max: 1.2 });

      // Act
      const ring = landingTiming(pulse, ringDuration);

      // Assert
      expect(ring.delay).toBeCloseTo(pulse.delay + pulse.duration, 9);
      expect(ring.duration + ring.repeatDelay).toBeCloseTo(pulse.duration + pulse.repeatDelay, 9);
    });
  });

  it('never returns a negative repeat delay for a ring longer than the pulse period', () => {
    // Arrange
    const pulse = { duration: 0.5, delay: 0, repeatDelay: 0.1 };

    // Act
    const ring = landingTiming(pulse, 2);

    // Assert
    expect(ring.repeatDelay).toBe(0);
  });
});
