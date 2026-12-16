import { describe, expect, it } from 'vitest';

import { BUTTON_SIZES, BUTTON_VARIANTS, buttonClasses } from './buttonStyles';

const COMBINATIONS = BUTTON_VARIANTS.flatMap((variant) =>
  BUTTON_SIZES.map((size) => [variant, size] as const),
);

const classesOf = (value: string): string[] => value.split(' ');

describe('buttonClasses', () => {
  it.each(COMBINATIONS)('%s/%s has a visible keyboard focus ring', (variant, size) => {
    // Arrange & Act
    const classes = classesOf(buttonClasses({ variant, size }));

    // Assert
    expect(classes).toContain('focus-visible:outline-2');
    expect(classes).toContain('focus-visible:outline-accent');
  });

  it.each(COMBINATIONS)('%s/%s is at least 36px tall (h-9 or more)', (variant, size) => {
    // Arrange & Act
    const height = /^h-(\d+)$/.exec(
      classesOf(buttonClasses({ variant, size })).find((c) => /^h-\d+$/.test(c)) ?? '',
    )?.[1];

    // Assert
    expect(Number(height)).toBeGreaterThanOrEqual(9);
  });

  it.each(COMBINATIONS)('%s/%s has exactly one height and one font size', (variant, size) => {
    // Arrange & Act
    const classes = classesOf(buttonClasses({ variant, size }));

    // Assert
    expect(classes.filter((c) => c.startsWith('h-'))).toHaveLength(1);
    expect(classes.filter((c) => /^text-(sm|control|base)$/.test(c))).toHaveLength(1);
  });

  it('lets a className override the size height', () => {
    // Arrange & Act
    const classes = classesOf(buttonClasses({ size: 'lg', className: 'h-14' }));

    // Assert
    expect(classes).toContain('h-14');
    expect(classes).not.toContain('h-12');
  });

  it('stretches only when fullWidth is set', () => {
    // Arrange & Act
    const stretched = classesOf(buttonClasses({ fullWidth: true }));
    const regular = classesOf(buttonClasses());

    // Assert
    expect(stretched).toContain('w-full');
    expect(regular).not.toContain('w-full');
  });
});
