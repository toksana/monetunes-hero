import interLatinWoff2 from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';

import type { Route } from './+types/root';
import { ErrorPage } from './components/error/ErrorPage';
import { MotionProvider } from './components/motion/MotionProvider';
import { ERROR_PAGE } from './content/errors';
import { HEADER } from './content/home';
import { useHydrated } from './hooks/useHydrated';
import { errorKind } from './lib/errorKind';
import { SITE } from './lib/seo/currentSite';
import { organizationJsonLd, serializeJsonLd, webSiteJsonLd } from './lib/seo/jsonLd';
import { CLEAN_HEAD_SCRIPT } from './lib/cleanHead';
import './app.css';

// Same value as the `canvas` token. Browsers read theme-color from HTML,
// so it has to be a literal here.
const THEME_COLOR = '#0a0a0a'; // lint-tokens-ignore

// Site-wide structured data, rendered once into every pre-rendered page.
const SITE_JSON_LD = serializeJsonLd([organizationJsonLd(SITE), webSiteJsonLd(SITE)]);

export const links: Route.LinksFunction = () => [
  // Preload only the latin subset: it is the one the hero text needs on first
  // paint. Other subsets load on demand through `unicode-range`.
  {
    rel: 'preload',
    href: interLatinWoff2,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  },
  { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
  { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
  { rel: 'icon', href: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

export const Layout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content={THEME_COLOR} />
      <Meta />
      <Links />
      <script
        type="application/ld+json"
        // Safe: serializeJsonLd escapes "<", so the payload cannot close the tag.
        dangerouslySetInnerHTML={{ __html: SITE_JSON_LD }}
      />
      {/* Last in <head>: runs after the parser has seen every injected node, before hydration. */}
      <script dangerouslySetInnerHTML={{ __html: CLEAN_HEAD_SCRIPT }} />
    </head>
    <body>
      {children}
      <ScrollRestoration />
      <Scripts />
    </body>
  </html>
);

const App = () => (
  <MotionProvider>
    <Outlet />
  </MotionProvider>
);

export default App;

// Unknown URLs land here via the SPA fallback; thrown errors too. The fallback
// HTML has an empty body, so the page renders only after hydration: rendering
// it during hydration would not match that HTML (React hydration error 418).
export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return (
    <ErrorPage
      copy={ERROR_PAGE[errorKind(error)]}
      siteName={SITE.name}
      homeLabel={HEADER.homeLabel}
    />
  );
};
