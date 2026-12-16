import { createSiteConfig, resolveSiteUrl } from './site';

/** Site config for this build. VITE_SITE_URL points absolute URLs at another origin (see netlify.toml). */
export const SITE = createSiteConfig(resolveSiteUrl(import.meta.env.VITE_SITE_URL));
