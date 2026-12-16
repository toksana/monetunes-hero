import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it.each([
    ['duration-fast', 'duration-slow'],
    ['duration-base', 'duration-200'],
    ['rounded-sm', 'rounded-tile'],
    ['ease-in', 'ease-out-brand'],
    ['text-sm', 'text-control'],
    ['text-xs', 'text-eyebrow'],
    ['tracking-wide', 'tracking-eyebrow'],
    ['bg-canvas', 'bg-surface-1'],
    ['text-fg-muted', 'text-fg-primary'],
  ])('keeps only the last of conflicting %s and %s', (first, last) => {
    // Arrange & Act
    const result = cn(first, last);

    // Assert
    expect(result).toBe(last);
  });

  it.each([
    ['text-control', 'text-accent-fg'],
    ['text-eyebrow', 'text-fg-secondary'],
    ['text-sm', 'text-fg-primary'],
    ['duration-fast', 'ease-out-brand'],
    ['border', 'border-line/22'],
  ])('keeps both %s and %s because they set different properties', (a, b) => {
    // Arrange & Act
    const result = cn(a, b);

    // Assert
    expect(result).toBe(`${a} ${b}`);
  });

  it('drops falsy values', () => {
    // Arrange
    const kept = faker.helpers.arrayElement(['bg-canvas', 'text-fg-primary', 'rounded-tile']);

    // Act
    const result = cn(false, kept, null, undefined, '', 0);

    // Assert
    expect(result).toBe(kept);
  });

  it('returns an empty string for no input', () => {
    // Arrange & Act
    const result = cn();

    // Assert
    expect(result).toBe('');
  });
});
