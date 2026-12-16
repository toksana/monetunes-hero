/**
 * SEO registry: one entry per pre-rendered page.
 *
 * Read by route `meta()` exports and by the build-time sitemap script, so it
 * must stay plain data (no `import.meta.env`, no DOM). Adding a page means:
 * an entry here + the path in react-router.config.ts `prerender` + a `meta()`
 * export that calls `buildMeta(PAGES.<key>, SITE)`.
 */

export interface PageSeo {
  /** Absolute path, starting with "/". */
  path: string;
  /** ≤ 60 characters, so search results do not truncate it. */
  title: string;
  /** 70–160 characters. */
  description: string;
  /** Path to a 1200×630 image in /public. */
  ogImage: string;
  ogImageAlt: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** Sitemap priority, 0.0–1.0. */
  priority: number;
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Monetunes | Collect Every Royalty You’re Owed',
    description:
      'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership. No subscription, no upfront fee.',
    ogImage: '/og/home.png',
    ogImageAlt: 'Monetunes: find royalties you’re owed across 200+ collection societies',
    changefreq: 'weekly',
    priority: 1,
  },
} as const satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof PAGES;

export const PAGE_LIST: readonly PageSeo[] = Object.values(PAGES);
