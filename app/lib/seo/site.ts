/**
 * Site-wide SEO settings shared by every page.
 *
 * `siteUrl` is the production origin by default so canonical URLs always point
 * at monetunes.com. A deploy preview can override it with VITE_SITE_URL to get
 * working absolute OG image URLs on its own domain.
 */

export interface SiteConfig {
  name: string;
  siteUrl: string;
  locale: string;
  twitterHandle: string;
  logoPath: string;
  description: string;
  sameAs: readonly string[];
}

export const PRODUCTION_SITE_URL = 'https://www.monetunes.com';

export const createSiteConfig = (siteUrl: string = PRODUCTION_SITE_URL): SiteConfig => ({
  name: 'Monetunes',
  siteUrl,
  locale: 'en_US',
  twitterHandle: '@getmonetunes',
  logoPath: '/favicon-512.png',
  description:
    'Music rights infrastructure that recovers unpaid royalties for artists, labels, and publishers across 200+ societies.',
  sameAs: [
    'https://www.linkedin.com/company/monetunes/',
    'https://x.com/getmonetunes',
    'https://www.instagram.com/getmonetunes',
  ],
});
