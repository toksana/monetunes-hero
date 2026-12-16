# Monetunes hero: pre-rendered rebuild

A rebuild of the [monetunes.com](https://www.monetunes.com) homepage hero in React, TypeScript and Tailwind CSS. Each page is pre-rendered at build time, so it ships as real HTML with its own title, description, Open Graph image and structured data.

**Live:** https://monetunes-hero-h6by.netlify.app/

![Desktop hero](docs/screenshots/desktop.webp)

## Contents

- [What this solves](#what-this-solves)
- [Results](#results)
- [Improvements over the original](#improvements-over-the-original)
- [Stack](#stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How SEO works here](#how-seo-works-here)
- [Adding a page](#adding-a-page)
- [Design tokens](#design-tokens)
- [Testing](#testing)
- [Deployment](#deployment)
- [Decisions and trade-offs](#decisions-and-trade-offs)
- [Scope](#scope)

## What this solves

The live site is a client-rendered Vite SPA. Its HTML is an empty `<div id="root">`, and every URL returns the same `<title>`, description and Open Graph tags. For example, `/pricing` returns the homepage title. Structured data is only added by JavaScript. Crawlers and link-preview bots that don't run JavaScript see an empty, identical page on every route.

This rebuild uses **React Router framework mode with `ssr: false` and `prerender`**. At build time every page is rendered to static HTML, and that HTML already contains:

- the full hero markup (headline, copy, form, illustration);
- a unique `<title>`, meta description and `<link rel="canonical">`;
- Open Graph and Twitter tags with absolute URLs and a 1200×630 image;
- Organization and WebSite JSON-LD;
- a generated `sitemap.xml` and `robots.txt`.

There is no server to run: the output is plain static files on Netlify's CDN.

## Results

Measured on the live deploy.

|                     | Accessibility | Best Practices | SEO |
| ------------------- | ------------- | -------------- | --- |
| Lighthouse, mobile  | 100           | 100            | 100 |
| Lighthouse, desktop | 96 ¹          | 100            | 100 |

- **LCP 1.67 s, CLS 0.00** on a mobile trace with Slow 4G and 4× CPU throttling.
- The pre-rendered HTML passes the same checks with JavaScript turned off (see `e2e/seo.spec.ts`).

¹ One finding, inherited from the original design: the red "Free Royalty Calculator" link in the desktop header has 3.7:1 contrast, below the 4.5:1 that WCAG AA asks for at that size. Fixing it means adding a lighter red for small text, which is a brand decision, so it's left as is.

## Improvements over the original

The brand is kept 1:1: colours, type, layout and copy. These changes are deliberate, each for a reason.

| Area                | Original                                                                      | This build                                                                                                                                                             | Why                                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Mobile illustration | The society diagram is hidden on phones                                       | The same diagram scales down and stays                                                                                                                                 | It is the value proposition ("200+ societies, one place"); phones are most of the traffic                                |
| Mobile layout       | Content is centred in the screen, leaving a large empty band under the header | Content starts under the header                                                                                                                                        | The headline and form are visible sooner                                                                                 |
| Trust row           | None                                                                          | "No upfront fee · No subscription · Keep 100% ownership" under the form                                                                                                | Answers the first objections at the point of action. The claims come from the site's own meta description; none are new. |
| Search form         | Labelled input and a submit button                                            | Validation messages tied to the field (`aria-invalid`, `aria-describedby`, a live region); Spotify artist links recognised while typing; a busy state while submitting | Clear feedback before anything is sent                                                                                   |
| Mobile menu         | Opens without focus management                                                | Radix Dialog: focus trap, Esc to close, page scroll locked, focus returns to the button                                                                                | Keyboard and screen-reader users can use it                                                                              |
| Society marquee     | Logos cut off at hard edges                                                   | Edges fade out                                                                                                                                                         | Logos enter and leave softly                                                                                             |
| Motion              | Pulses along the diagram lines                                                | Also a staggered entrance in CSS, so it starts before JavaScript loads. The headline (LCP element) is never hidden. Everything stops under `prefers-reduced-motion`.   | Subtle, and costs nothing in LCP                                                                                         |
| Unknown URLs        | 404 status, but the homepage title and description                            | 404 status with a branded "page not found" screen, its own title and `noindex`                                                                                         | Search engines and people both see that the page does not exist                                                          |
| Accessibility       | No skip link                                                                  | Skip link, visible focus rings, landmarks, a text alternative for the diagram                                                                                          | Keyboard and screen-reader support                                                                                       |

| Before (live site, 390 px)                                 | After (this build, 390 px)                                  |
| ---------------------------------------------------------- | ----------------------------------------------------------- |
| ![Original on mobile](docs/screenshots/mobile-before.webp) | ![This build on mobile](docs/screenshots/mobile-after.webp) |

The "Powered by Netlify" badge in the second screenshot is added by Netlify on the free plan; it is not part of the code.

## Stack

|               | Choice                                                             | Why                                                                 |
| ------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Framework     | React 19, React Router 8 (framework mode)                          | Build-time pre-rendering with per-route `meta()`, no runtime server |
| Language      | TypeScript (strict, `noUncheckedIndexedAccess`)                    |                                                                     |
| Styling       | Tailwind CSS 4 with design tokens in `@theme`                      | See [Design tokens](#design-tokens)                                 |
| UI primitives | Radix Navigation Menu and Dialog                                   | Accessible dropdown and mobile menu, styled from scratch            |
| Motion        | `motion` (Framer Motion) through `LazyMotion`                      | Animation features load in a separate chunk after hydration         |
| Font          | Inter Variable, self-hosted (`@fontsource-variable`)               | One preloaded latin subset; no third-party request                  |
| Tests         | Vitest and Testing Library; Playwright                             | Unit and component tests; end-to-end against the production build   |
| Quality       | ESLint (typescript-eslint strict, jsx-a11y, react-hooks), Prettier |                                                                     |
| Hosting       | Netlify                                                            | Static files, configured in `netlify.toml`                          |

## Getting started

Requires Node 22.12+ (see `.nvmrc`) and pnpm 11 (pinned in `packageManager`; `corepack enable` installs it).

```bash
pnpm install
pnpm dev          # dev server at http://localhost:5173
pnpm build        # pre-render into build/client
pnpm preview      # serve the build at http://localhost:4173
```

| Script              | What it does                                                                      |
| ------------------- | --------------------------------------------------------------------------------- |
| `pnpm check`        | Everything below except e2e. Run it before every commit.                          |
| `pnpm typecheck`    | Generates route types, then runs `tsc`                                            |
| `pnpm lint`         | ESLint                                                                            |
| `pnpm lint:tokens`  | Fails on colour literals outside `app/app.css`                                    |
| `pnpm format:check` | Prettier, including Tailwind class order                                          |
| `pnpm test`         | Vitest, once                                                                      |
| `pnpm e2e`          | Builds, serves and runs Playwright (crawler, mobile, tablet and desktop projects) |

The first `pnpm e2e` needs browsers: `pnpm exec playwright install chromium`.

## Project structure

```
app/
  root.tsx              document shell: <head>, JSON-LD, root error boundary
  routes.ts             route list (one route: /)
  routes/home.tsx       homepage: meta() and page composition
  content/              all user-facing copy (home.ts, errors.ts)
  components/
    header/             site header, desktop nav, mobile menu
    hero/               hero copy, search form, society diagram, logo marquee
    motion/             LazyMotion provider, CSS <Reveal>
    error/              404 / error page
    ui/                 Button and shared styles
  hooks/                useScrolled, useArtistSearch, useHydrated
  lib/                  pure logic: artist query parsing, motion timing, cn()
  lib/seo/              page registry, meta builder, JSON-LD, sitemap
  app.css               design tokens and global styles
e2e/                    Playwright specs
scripts/lint-tokens/    token linter
public/                 favicons, OG image, web manifest
react-router.config.ts  pre-render list, sitemap and robots generation
netlify.toml            build, 404 fallback, headers
```

The code follows a few rules:

- **Copy lives in `app/content/`, not in components.** Copy edits never touch JSX, and one string can feed the UI, the tests and the SEO tags. `app/content/home.ts` explains this in more detail.
- **Logic that can be pure is pure**, with tests next to it: geometry of the diagram, pulse timing, query parsing, the form's state machine, SEO builders.
- **Components stay small and presentational.** Behaviour is in hooks; data is passed in through props.

## How SEO works here

1. `app/lib/seo/pages.ts` is the registry: one entry per page with path, title, description, OG image and sitemap settings.
2. Each route exports `meta()`, which calls `buildMeta(page, SITE)`. That returns the title, description, canonical, Open Graph and Twitter tags, all as absolute URLs.
3. `app/root.tsx` renders Organization and WebSite JSON-LD into every page. The JSON is escaped so it can't close the `<script>` tag.
4. `react-router.config.ts` pre-renders every path in the registry and, after the build, writes `sitemap.xml` and `robots.txt` from the same registry.

**Absolute URLs** use `https://www.monetunes.com` by default. Set `VITE_SITE_URL` to build for another origin. The value is validated: an empty value falls back to production, and an invalid one stops the build. The Netlify build sets it to the deploy's own address (see [Deployment](#deployment)).

You can check the result without a browser:

```bash
pnpm build
grep -o '<title>[^<]*</title>\|<link rel="canonical"[^>]*>' build/client/index.html
```

## Adding a page

1. Add an entry to `PAGES` in `app/lib/seo/pages.ts`, and put a 1200×630 PNG in `public/og/`. A test checks that the file exists.
2. Add the route in `app/routes.ts` and create `app/routes/<name>.tsx` with:

   ```ts
   export const meta: Route.MetaFunction = () => buildMeta(PAGES.<name>, SITE);
   ```

3. Put the page's copy in `app/content/<name>.ts`.

The page is then pre-rendered, listed in the sitemap and covered by the meta tests. Nothing else needs to change.

## Design tokens

All colours, radii, durations and easings are tokens in `app/app.css`, in two layers:

- **Primitives** (`--mt-red-600`, `--mt-neutral-950`, …) are raw values. They generate no Tailwind classes.
- **Semantic tokens** in `@theme` (`canvas`, `surface-1`…`4`, `fg-primary`, `fg-secondary`, `fg-muted`, `line`, `accent`, …) point at primitives. Components only use these: `bg-canvas`, `text-fg-secondary`, `border-line/14`.

Two mechanisms keep it that way:

- `--color-*: initial` removes Tailwind's default palette, so `bg-red-500` simply doesn't exist.
- `pnpm lint:tokens` fails on hex colours, colour functions or primitive tokens anywhere outside `app/app.css`.

A new colour starts as a token in `app/app.css`.

## Testing

- **Unit and component tests** (Vitest, next to the code they test): SEO builders, the society diagram's geometry (every node stays inside the view box for random sizes), pulse timing, query parsing, the form's reducer, the header and menu, the marquee, the error page.
  - Tests use generated data (`@faker-js/faker`) and check rules that must always hold, not just a few hand-picked values.
  - Each test was checked by deliberately breaking the code it covers and confirming that it fails.
- **End-to-end** (Playwright, against the production build):
  - `seo.spec.ts` loads the page with JavaScript **disabled** and checks every tag, the JSON-LD, the sitemap and robots.txt.
  - `layout.spec.ts` runs at 375, 768 and 1440 px: no horizontal scroll, the headline in the first screen, all logos loaded.
  - `search.spec.ts`: validation, Spotify link detection, the busy and "nothing was sent" states.
  - `mobile-menu.spec.ts`: scroll lock, Esc, focus return.
  - `reduced-motion.spec.ts`: animations run by default and none run with reduced motion.
  - `hydration.spec.ts`: injects what Netlify adds to the HTML and fails on any page error.

## Deployment

Netlify builds from `main` on every push, using `netlify.toml`:

- The build command is `VITE_SITE_URL=$URL pnpm build`. `$URL` is the site's own Netlify address, so canonical, OG image, sitemap and robots point at this deploy and link previews of the demo work.
- The output in `build/client` is published as is.
- Pre-rendered pages and files are served directly. **Any other path gets the SPA fallback with a 404 status:** React Router renders the "page not found" screen, and crawlers get a real 404, not a soft one.
- Hashed files in `/assets/` are cached for a year (`immutable`).
- Baseline security headers: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.

Node and pnpm versions come from `.nvmrc` and `packageManager`, so local and CI builds match.

## Decisions and trade-offs

- **React Router 8 rather than 7.** The plan named v7; v8 was current when the project started. The pre-rendering and `meta()` APIs are the same.
- **Pinned tool versions.**
  - TypeScript is held at 6.0 because typescript-eslint supports TypeScript below 6.1.
  - ESLint is held at 9 because `eslint-plugin-jsx-a11y` doesn't support 10 yet.
  - Vite is held at 8.4.x because pnpm's minimum-release-age policy blocks versions published in the last few days.
- **`meta()` instead of React 19 `<title>` tags.** Route `meta()` is what React Router merges and pre-renders per route. React 19 tags are used only on the error page, where `meta()` doesn't run.
- **CSS for the entrance, `motion` for the diagram.** A CSS entrance starts with the first paint of the pre-rendered HTML; a JavaScript one would wait for hydration. `motion` is used where CSS can't do the job (pulses along SVG paths) and loads after hydration.
- **One diagram for all sizes.** The SVG scales through its `viewBox` instead of having a separate compact layout. It reads well at 375 px and keeps a single source of geometry.
- **The submit button keeps one label.** Changing its text when a Spotify link is recognised made the input jump width; the recognition message under the field carries that information instead.
- **Marquee logos are not lazy-loaded.** With `loading="lazy"` each logo waited until it crossed the clipped edge and popped in mid-scroll. They load at low priority instead (`fetchPriority="low"`), which also stops React from preloading them in `<head>`.
- **An inline script removes comments and text from `<head>` before hydration.** Netlify inserts an HTML comment into every page's `<head>`. React hydrates the whole document, so that comment was a hydration mismatch: React threw away the pre-rendered markup and re-rendered the page. React never puts comments or text in `<head>`, so removing them is safe (`app/lib/cleanHead.ts`).
- **The error page renders after hydration.** The SPA fallback has an empty body; rendering the error page during hydration wouldn't match it (`useHydrated`).
- **The logo is the site's PNG, not an SVG.** No SVG source was available. The PNG has fixed dimensions and is preloaded.
- **No `FAQPage` structured data.** The hero has no FAQ content, and structured data has to describe what is on the page.
- **The OG image is a static PNG**, designed for this page (`public/og/home.png`).

## Scope

The task was the homepage hero, so the header and forms are **UI only**:

- Navigation links point to the live site.
- "Book a demo", "Sign in" and "Sign up" are visual buttons.
- The search form validates and shows its states but sends nothing, and says so: "Demo only: nothing was sent."
