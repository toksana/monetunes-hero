import type { MetaDescriptor } from 'react-router';
import { describe, expect, it } from 'vitest';

import { buildMeta } from './buildMeta';
import { makePage, makeSite } from './testFactories';

const SAMPLES = 25;

/** Reads a string attribute from a descriptor; MetaDescriptor is a union, so narrow at runtime. */
const attr = (tag: MetaDescriptor, key: string): string | undefined => {
  const value: unknown = (tag as Record<string, unknown>)[key];
  return typeof value === 'string' ? value : undefined;
};

const contentOf = (meta: MetaDescriptor[], key: 'name' | 'property', value: string) => {
  const tag = meta.find((t) => attr(t, key) === value);
  return tag && attr(tag, 'content');
};

const canonicalOf = (meta: MetaDescriptor[]) =>
  meta.filter((tag) => attr(tag, 'tagName') === 'link' && attr(tag, 'rel') === 'canonical');

describe('buildMeta', () => {
  it('makes every URL absolute and rooted at the site origin', () => {
    Array.from({ length: SAMPLES }).forEach(() => {
      // Arrange
      const site = makeSite();
      const page = makePage();
      const origin = new URL(site.siteUrl).origin;

      // Act
      const meta = buildMeta(page, site);

      // Assert
      const urls = [
        canonicalOf(meta).map((tag) => attr(tag, 'href'))[0],
        contentOf(meta, 'property', 'og:url'),
        contentOf(meta, 'property', 'og:image'),
        contentOf(meta, 'name', 'twitter:image'),
      ];
      urls.forEach((url) => {
        expect(url?.startsWith(`${origin}/`)).toBe(true);
      });
      expect(contentOf(meta, 'property', 'og:url')).toBe(`${origin}${page.path}`);
      expect(contentOf(meta, 'property', 'og:image')).toBe(`${origin}${page.ogImage}`);
    });
  });

  it('emits exactly one title and one canonical link', () => {
    // Arrange
    const page = makePage();

    // Act
    const meta = buildMeta(page, makeSite());

    // Assert
    expect(meta.filter((tag) => 'title' in tag)).toEqual([{ title: page.title }]);
    expect(canonicalOf(meta)).toHaveLength(1);
  });

  it('uses the same title and description for search, Open Graph and Twitter', () => {
    // Arrange
    const page = makePage();

    // Act
    const meta = buildMeta(page, makeSite());

    // Assert
    expect(contentOf(meta, 'name', 'description')).toBe(page.description);
    expect(contentOf(meta, 'property', 'og:title')).toBe(page.title);
    expect(contentOf(meta, 'property', 'og:description')).toBe(page.description);
    expect(contentOf(meta, 'name', 'twitter:title')).toBe(page.title);
    expect(contentOf(meta, 'name', 'twitter:description')).toBe(page.description);
  });

  it('declares a large-image card with 1200×630 Open Graph dimensions', () => {
    // Arrange & Act
    const meta = buildMeta(makePage(), makeSite());

    // Assert
    expect(contentOf(meta, 'name', 'twitter:card')).toBe('summary_large_image');
    expect(contentOf(meta, 'property', 'og:image:width')).toBe('1200');
    expect(contentOf(meta, 'property', 'og:image:height')).toBe('630');
  });

  it('never emits the same meta name or property twice', () => {
    // Arrange & Act
    const meta = buildMeta(makePage(), makeSite());

    // Assert
    const keys = meta.flatMap((tag) => [attr(tag, 'name'), attr(tag, 'property')]).filter(Boolean);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
