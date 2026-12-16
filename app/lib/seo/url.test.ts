import { describe, expect, it } from 'vitest';

import { randomPath, randomSiteUrl } from './testFactories';
import { absoluteUrl } from './url';

const SAMPLES = 50;

describe('absoluteUrl', () => {
  it('joins any origin and path with exactly one slash between them', () => {
    Array.from({ length: SAMPLES }).forEach(() => {
      // Arrange
      const siteUrl = randomSiteUrl();
      const path = randomPath();
      const origin = new URL(siteUrl).origin;

      // Act
      const url = absoluteUrl(siteUrl, path);

      // Assert
      expect(url).toBe(`${origin}${path}`);
    });
  });

  it('keeps hash fragments used as schema.org ids', () => {
    // Arrange
    const siteUrl = randomSiteUrl();

    // Act
    const url = absoluteUrl(siteUrl, '/#organization');

    // Assert
    expect(url).toBe(`${new URL(siteUrl).origin}/#organization`);
  });
});
