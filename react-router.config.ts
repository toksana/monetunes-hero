import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { Config } from '@react-router/dev/config';

import { PAGE_LIST } from './app/lib/seo/pages';
import { PRODUCTION_SITE_URL } from './app/lib/seo/site';
import { buildRobotsTxt, buildSitemapXml } from './app/lib/seo/sitemap';

export default {
  // Static hosting: no runtime server. Every page in the SEO registry ships as
  // real HTML; any other path falls back to the SPA shell.
  ssr: false,
  prerender: PAGE_LIST.map((page) => page.path),

  // sitemap.xml and robots.txt come from the same registry, so a new page
  // cannot be pre-rendered without being listed (or the other way round).
  buildEnd: async ({ reactRouterConfig }) => {
    const siteUrl = process.env.VITE_SITE_URL ?? PRODUCTION_SITE_URL;
    const clientDir = join(reactRouterConfig.buildDirectory, 'client');

    await Promise.all([
      writeFile(join(clientDir, 'sitemap.xml'), buildSitemapXml(PAGE_LIST, siteUrl)),
      writeFile(join(clientDir, 'robots.txt'), buildRobotsTxt(siteUrl)),
    ]);
  },
} satisfies Config;
