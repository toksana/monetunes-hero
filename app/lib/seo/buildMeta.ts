import type { MetaDescriptor } from 'react-router';

import type { PageSeo } from './pages';
import type { SiteConfig } from './site';
import { absoluteUrl } from './url';

const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

/**
 * Turns a page's SEO entry into the full set of head tags: title, description,
 * canonical, Open Graph and Twitter card. Every URL is absolute, because
 * crawlers and link unfurlers do not resolve relative ones.
 */
export const buildMeta = (page: PageSeo, site: SiteConfig): MetaDescriptor[] => {
  const url = absoluteUrl(site.siteUrl, page.path);
  const image = absoluteUrl(site.siteUrl, page.ogImage);

  return [
    { title: page.title },
    { name: 'description', content: page.description },
    { tagName: 'link', rel: 'canonical', href: url },

    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: site.locale },
    { property: 'og:url', content: url },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
    { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
    { property: 'og:image:alt', content: page.ogImageAlt },

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: site.twitterHandle },
    { name: 'twitter:title', content: page.title },
    { name: 'twitter:description', content: page.description },
    { name: 'twitter:image', content: image },
    { name: 'twitter:image:alt', content: page.ogImageAlt },
  ];
};
