import type { Config } from '@react-router/dev/config';

export default {
  // Static hosting: no runtime server. Every path listed in `prerender`
  // ships as real HTML; any other path falls back to the SPA shell.
  ssr: false,
  prerender: ['/'],
} satisfies Config;
