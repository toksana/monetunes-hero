import type { PageSeo } from './pages';
import { absoluteUrl } from './url';

/**
 * Build-time generators for sitemap.xml and robots.txt. Pure string output,
 * written to the client build by `buildEnd` in react-router.config.ts.
 */

const XML_ENTITIES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

export const escapeXml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => XML_ENTITIES[char] ?? char);

const urlEntry = (page: PageSeo, siteUrl: string): string =>
  [
    '  <url>',
    `    <loc>${escapeXml(absoluteUrl(siteUrl, page.path))}</loc>`,
    `    <changefreq>${page.changefreq}</changefreq>`,
    `    <priority>${page.priority.toFixed(1)}</priority>`,
    '  </url>',
  ].join('\n');

export const buildSitemapXml = (pages: readonly PageSeo[], siteUrl: string): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((page) => urlEntry(page, siteUrl)),
    '</urlset>',
    '',
  ].join('\n');

export const buildRobotsTxt = (siteUrl: string): string =>
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${absoluteUrl(siteUrl, '/sitemap.xml')}`, ''].join(
    '\n',
  );
