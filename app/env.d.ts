interface ImportMetaEnv {
  /** Origin used for canonical/OG URLs. Defaults to the production site. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
