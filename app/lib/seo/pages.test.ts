import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { PAGE_LIST } from './pages';

const TITLE_MAX = 60;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;

describe('PAGES registry', () => {
  it.each(PAGE_LIST.map((page) => [page.path, page] as const))(
    '%s fits search result length limits',
    (_path, page) => {
      // Arrange & Act
      const { title, description } = page;

      // Assert
      expect(title.length).toBeLessThanOrEqual(TITLE_MAX);
      expect(description.length).toBeGreaterThanOrEqual(DESCRIPTION_MIN);
      expect(description.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
    },
  );

  it.each(PAGE_LIST.map((page) => [page.path, page] as const))(
    '%s has a root-relative path, OG image and a valid sitemap priority',
    (_path, page) => {
      // Arrange & Act
      const { path, ogImage, priority } = page;

      // Assert
      expect(path.startsWith('/')).toBe(true);
      expect(ogImage).toMatch(/^\/.+\.(png|jpe?g)$/);
      expect(priority).toBeGreaterThanOrEqual(0);
      expect(priority).toBeLessThanOrEqual(1);
    },
  );

  it.each(PAGE_LIST.map((page) => [page.path, page] as const))(
    '%s points at an OG image that exists in /public',
    (_path, page) => {
      // Arrange
      const file = join(process.cwd(), 'public', page.ogImage);

      // Act
      const exists = existsSync(file);

      // Assert
      expect(exists).toBe(true);
    },
  );

  it('has unique paths and unique titles', () => {
    // Arrange
    const paths = PAGE_LIST.map((page) => page.path);
    const titles = PAGE_LIST.map((page) => page.title);

    // Act & Assert
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
