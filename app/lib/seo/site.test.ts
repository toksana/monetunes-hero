import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { PRODUCTION_SITE_URL, resolveSiteUrl } from './site';
import { randomPath } from './testFactories';

describe('resolveSiteUrl', () => {
  it.each([
    ['unset', undefined],
    ['empty', ''],
    ['blank', '   '],
  ])('falls back to production when the value is %s', (_, raw) => {
    // Arrange & Act
    const siteUrl = resolveSiteUrl(raw);

    // Assert
    expect(siteUrl).toBe(PRODUCTION_SITE_URL);
  });

  it('keeps only the origin of any http(s) URL', () => {
    // Arrange
    const origin = faker.internet.url({ appendSlash: false });
    const raw = `${origin}${faker.helpers.arrayElement(['', '/', randomPath()])}`;

    // Act
    const siteUrl = resolveSiteUrl(raw);

    // Assert
    expect(siteUrl).toBe(new URL(origin).origin);
  });

  it('accepts a Netlify deploy URL as is', () => {
    // Arrange
    const raw = 'https://monetunes-hero-h6by.netlify.app';

    // Act
    const siteUrl = resolveSiteUrl(raw);

    // Assert
    expect(siteUrl).toBe(raw);
  });

  it.each([
    ['a bare host', 'monetunes-hero.netlify.app'],
    ['a relative path', '/demo'],
    ['another protocol', 'ftp://example.com'],
  ])('rejects %s', (_, raw) => {
    // Arrange & Act & Assert
    expect(() => resolveSiteUrl(raw)).toThrow(/absolute http\(s\) URL/);
  });
});
