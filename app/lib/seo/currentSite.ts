import { createSiteConfig, PRODUCTION_SITE_URL } from './site';

/** Site config for this build. Set VITE_SITE_URL to point absolute URLs at a preview domain. */
export const SITE = createSiteConfig(import.meta.env.VITE_SITE_URL ?? PRODUCTION_SITE_URL);
