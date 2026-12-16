import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { buildRobotsTxt, buildSitemapXml, escapeXml } from './sitemap';
import { makePage, randomSiteUrl } from './testFactories';

const parseXml = (xml: string): Document => new DOMParser().parseFromString(xml, 'application/xml');

const locsOf = (doc: Document): string[] =>
  [...doc.getElementsByTagName('loc')].map((loc) => loc.textContent);

describe('buildSitemapXml', () => {
  it('lists every page exactly once as an absolute URL in a well-formed document', () => {
    // Arrange
    const siteUrl = randomSiteUrl();
    const origin = new URL(siteUrl).origin;
    const pages = faker.helpers
      .uniqueArray(() => makePage().path, faker.number.int({ min: 1, max: 12 }))
      .map((path) => makePage({ path }));

    // Act
    const doc = parseXml(buildSitemapXml(pages, siteUrl));

    // Assert
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(locsOf(doc)).toEqual(pages.map((page) => `${origin}${page.path}`));
  });

  it('keeps the document well-formed when a URL contains XML special characters', () => {
    // Arrange
    const siteUrl = randomSiteUrl();
    const page = makePage({ path: "/search?a=1&b='x'" });

    // Act
    const xml = buildSitemapXml([page], siteUrl);
    const doc = parseXml(xml);

    // Assert
    expect(xml).toContain('&amp;');
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(locsOf(doc)).toEqual([new URL(page.path, siteUrl).href]);
  });

  it('writes priority with one decimal and the page changefreq', () => {
    // Arrange
    const page = makePage({ priority: 1, changefreq: 'monthly' });

    // Act
    const doc = parseXml(buildSitemapXml([page], randomSiteUrl()));

    // Assert
    expect(doc.getElementsByTagName('priority')[0]?.textContent).toBe('1.0');
    expect(doc.getElementsByTagName('changefreq')[0]?.textContent).toBe('monthly');
  });

  it('produces an empty but valid urlset for no pages', () => {
    // Arrange & Act
    const doc = parseXml(buildSitemapXml([], randomSiteUrl()));

    // Assert
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(doc.getElementsByTagName('url')).toHaveLength(0);
  });
});

describe('escapeXml', () => {
  it('leaves no raw XML special characters in any string', () => {
    // Arrange
    const values = faker.helpers.multiple(() => faker.string.sample(30), { count: 50 });

    // Act
    const escaped = values.map(escapeXml);

    // Assert
    escaped.forEach((value) => {
      expect(value).not.toMatch(/[<>"']|&(?!amp;|lt;|gt;|quot;|apos;)/);
    });
  });
});

describe('buildRobotsTxt', () => {
  it('allows crawling and points at the absolute sitemap URL', () => {
    // Arrange
    const siteUrl = randomSiteUrl();

    // Act
    const robots = buildRobotsTxt(siteUrl);

    // Assert
    expect(robots.split('\n')).toEqual([
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${new URL(siteUrl).origin}/sitemap.xml`,
      '',
    ]);
  });
});
