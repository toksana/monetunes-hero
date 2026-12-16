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

const WEB_PROTOCOLS = new Set(['http:', 'https:']);

// URL.parse would do, but this module also runs in browsers that predate it.
const parseUrl = (value: string): URL | null => {
  try {
    return new URL(value);
  } catch (error) {
    if (error instanceof TypeError) return null;
    throw error;
  }
};

/**
 * Origin for absolute URLs in this build, from VITE_SITE_URL. Unset or empty
 * (a CI variable that expanded to nothing) means production. Anything else
 * must be an absolute http(s) URL; only its origin is kept. An invalid value
 * fails the build instead of shipping broken canonical and OG URLs.
 */
export const resolveSiteUrl = (raw: string | undefined): string => {
  const value = raw?.trim() ?? '';
  if (value === '') return PRODUCTION_SITE_URL;
  const url = parseUrl(value);
  if (!url || !WEB_PROTOCOLS.has(url.protocol)) {
    throw new Error(`VITE_SITE_URL must be an absolute http(s) URL, got "${value}"`);
  }
  return url.origin;
};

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
