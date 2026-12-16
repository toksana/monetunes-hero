import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { MARQUEE_SOCIETIES } from './marqueeSocieties';

const ASSET_DIR = join(import.meta.dirname, '../../assets/societies/marquee');

/** Size of a lossless (VP8L) WebP: 14-bit width-1 and height-1 after the signature byte. */
const webpSize = (bytes: Buffer): { width: number; height: number } => {
  const chunk = bytes.toString('ascii', 12, 16);
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || chunk !== 'VP8L') {
    throw new Error(`Expected a lossless WebP, got chunk "${chunk}"`);
  }
  const bits = bytes.readUInt32LE(21);
  return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
};

describe('MARQUEE_SOCIETIES', () => {
  it.each(MARQUEE_SOCIETIES.map((logo) => [logo.slug, logo] as const))(
    'declares the intrinsic size of %s.webp',
    (slug, logo) => {
      // Arrange
      const bytes = readFileSync(join(ASSET_DIR, `${slug}.webp`));

      // Act
      const size = webpSize(bytes);

      // Assert
      expect({ width: logo.width, height: logo.height }).toEqual(size);
    },
  );

  it('has unique slugs and names, so React keys and alt texts do not repeat', () => {
    // Arrange
    const slugs = MARQUEE_SOCIETIES.map((logo) => logo.slug);
    const names = MARQUEE_SOCIETIES.map((logo) => logo.name);

    // Act
    const uniqueSlugs = new Set(slugs);
    const uniqueNames = new Set(names);

    // Assert
    expect(uniqueSlugs.size).toBe(slugs.length);
    expect(uniqueNames.size).toBe(names.length);
  });
});
