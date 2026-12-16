import type { SiteConfig } from './site';
import { absoluteUrl } from './url';

/**
 * schema.org builders for structured data that applies to every page.
 * Rendered once in the root layout; page-specific schemas belong in the
 * route's `meta()` via the `script:ld+json` descriptor.
 *
 * FAQPage is deliberately not emitted: Google requires the Q&A to be visible
 * on the page, and this build only contains the hero.
 */

interface JsonLdBase {
  '@context': 'https://schema.org';
  '@type': string;
}

export interface OrganizationJsonLd extends JsonLdBase {
  '@type': 'Organization';
  '@id': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs: string[];
}

export interface WebSiteJsonLd extends JsonLdBase {
  '@type': 'WebSite';
  '@id': string;
  name: string;
  url: string;
  publisher: { '@id': string };
}

const organizationId = (site: SiteConfig): string => absoluteUrl(site.siteUrl, '/#organization');

export const organizationJsonLd = (site: SiteConfig): OrganizationJsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId(site),
  name: site.name,
  url: absoluteUrl(site.siteUrl, '/'),
  logo: absoluteUrl(site.siteUrl, site.logoPath),
  description: site.description,
  sameAs: [...site.sameAs],
});

export const webSiteJsonLd = (site: SiteConfig): WebSiteJsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl(site.siteUrl, '/#website'),
  name: site.name,
  url: absoluteUrl(site.siteUrl, '/'),
  publisher: { '@id': organizationId(site) },
});

/**
 * Serializes structured data for an inline <script>. `<` is escaped so a
 * value containing "</script>" cannot close the tag early.
 */
export const serializeJsonLd = (data: JsonLdBase | readonly JsonLdBase[]): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');
