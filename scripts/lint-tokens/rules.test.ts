import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { findTokenViolations, IGNORE_COMMENT } from './rules';

const SAMPLES = 25;

const randomHex = (): string =>
  faker.helpers.arrayElement([
    faker.color.rgb({ format: 'hex', casing: 'mixed' }),
    `#${faker.string.hexadecimal({ length: 3, prefix: '' })}`,
    `#${faker.string.hexadecimal({ length: 8, prefix: '' })}`,
  ]);

const randomColorFunction = (): string =>
  faker.helpers.arrayElement([
    `rgb(${faker.color.rgb({ format: 'decimal' }).join(' ')})`,
    `rgba(0, 0, 0, ${faker.number.float({ min: 0, max: 1, fractionDigits: 2 })})`,
    `hsl(${faker.number.int(360)} 50% 50%)`,
    'oklch(0.6 0.2 25)',
    'color-mix(in srgb, red, blue)',
  ]);

describe('findTokenViolations', () => {
  it('flags every hex color literal, wherever it appears in a class string', () => {
    Array.from({ length: SAMPLES }, randomHex).forEach((hex) => {
      // Arrange
      const source = `<div className="bg-[${hex}] text-fg-primary" />`;

      // Act
      const violations = findTokenViolations(source);

      // Assert
      expect(violations.map((v) => v.ruleId)).toEqual(['hex-color']);
      expect(violations[0]?.match).toBe(hex);
    });
  });

  it('flags every color function literal', () => {
    Array.from({ length: SAMPLES }, randomColorFunction).forEach((fn) => {
      // Arrange
      const source = `const style = { fill: '${fn}' };`;

      // Act
      const violations = findTokenViolations(source);

      // Assert
      expect(violations.map((v) => v.ruleId)).toContain('color-function');
    });
  });

  it('flags primitive tokens used outside the stylesheet', () => {
    // Arrange
    const source = `<path stroke="var(--mt-red-600)" />`;

    // Act
    const violations = findTokenViolations(source);

    // Assert
    expect(violations).toEqual([
      expect.objectContaining({ ruleId: 'primitive-token', match: '--mt-red-600' }),
    ]);
  });

  it('accepts semantic utilities, semantic CSS variables, anchors and HTML entities', () => {
    // Arrange
    const source = [
      '<a href="#find-royalties" className="bg-canvas text-fg-muted border-line/14" />',
      '<a href="#add" />',
      '<path stroke="var(--color-accent)" />',
      '<span>&#123;</span>',
      "const id = 'item-#1';",
    ].join('\n');

    // Act
    const violations = findTokenViolations(source);

    // Assert
    expect(violations).toEqual([]);
  });

  it('reports 1-based line and column of each violation in source order', () => {
    // Arrange
    const line = faker.number.int({ min: 1, max: 40 });
    const indent = faker.number.int({ min: 0, max: 20 });
    const source = `${'\n'.repeat(line - 1)}${' '.repeat(indent)}fill="#ffffff" stroke="rgb(0 0 0)"`;

    // Act
    const violations = findTokenViolations(source);

    // Assert
    expect(violations.map(({ line: l, column }) => [l, column])).toEqual([
      [line, indent + 7],
      [line, indent + 24],
    ]);
  });

  it('skips lines marked with the ignore comment', () => {
    // Arrange
    const source = `<meta name="theme-color" content="#0a0a0a" /> {/* ${IGNORE_COMMENT} */}`;

    // Act
    const violations = findTokenViolations(source);

    // Assert
    expect(violations).toEqual([]);
  });

  it('returns no violations for empty source', () => {
    // Arrange & Act
    const violations = findTokenViolations('');

    // Assert
    expect(violations).toEqual([]);
  });
});
