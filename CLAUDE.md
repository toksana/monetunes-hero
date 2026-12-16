# CLAUDE.md

Monetunes homepage hero, pre-rendered at build time with React Router 8 (framework mode, `ssr: false`), React 19, TypeScript and Tailwind CSS 4. Deployed as static files on Netlify. See README.md for the full picture.

## Commands

```bash
pnpm dev            # dev server, http://localhost:5173
pnpm build          # pre-render into build/client
pnpm preview        # serve build/client, http://localhost:4173
pnpm check          # typecheck + lint + lint:tokens + format:check + test
pnpm test           # Vitest once; pnpm test:watch for watch mode
pnpm e2e            # builds, serves and runs Playwright
pnpm format         # Prettier --write
```

`pnpm check` must pass before every commit. Run `pnpm e2e` when a change touches markup, routing, `<head>`, motion or `netlify.toml`.

## Architecture

- `react-router.config.ts`: pre-renders every path in `PAGE_LIST`, then writes `sitemap.xml` and `robots.txt`.
- `app/root.tsx`: document shell (`<head>`, JSON-LD, the head clean-up script) and the root `ErrorBoundary`.
- `app/routes/*.tsx`: one file per page; each exports `meta()` built with `buildMeta`.
- `app/content/*.ts`: all user-facing copy, typed `as const`. Components receive copy through props.
- `app/components/<area>/`: presentational components. Behaviour lives in `app/hooks/`.
- `app/lib/`: pure logic with tests next to it. `app/lib/seo/` holds the page registry, meta builder, JSON-LD and sitemap.
- `app/app.css`: design tokens (primitives in `:root`, semantic tokens in `@theme`) and custom utilities.

## Rules

- **Colours, radii, durations and easings come from tokens in `app/app.css`.** No hex, `rgb()`, `oklch()` or `--mt-*` primitives anywhere else; `pnpm lint:tokens` enforces it. A new colour is added as a token first. The only exception is a literal that must be in HTML, marked with `lint-tokens-ignore` (for example, `theme-color` in `root.tsx`).
- **Copy goes in `app/content/`**, never inline in JSX. Tests and e2e import the same constants instead of repeating strings.
- **A new page** needs a `PAGES` entry in `app/lib/seo/pages.ts`, a route in `app/routes.ts`, a route module with `meta = () => buildMeta(PAGES.x, SITE)`, and an OG PNG in `public/og/`. Never hard-code meta tags in components.
- **Motion:**
  - use `m.*` components, never `motion.*`; `LazyMotion` is in strict mode;
  - honour reduced motion (`MotionConfig reducedMotion="user"`, `motion-safe:` for CSS);
  - entrances use CSS (`<Reveal>`), so they run before hydration.
- **Never hide above-the-fold content in the pre-rendered HTML.** The h1 is the LCP element and is never animated or set to `opacity: 0`.
- **Images need `width` and `height`.** Below-the-fold images that must not be lazy get `fetchPriority="low"`. Otherwise React 19 adds a `<link rel="preload">` to `<head>` for each one.
- **Markup must be identical on the server and the client.** No `Math.random()`, `Date.now()` or `window` during render (pulse timing is deterministic for this reason). Client-only UI goes behind `useHydrated()`.
- **TypeScript:**
  - strict mode, no `any`;
  - `import type` for types;
  - `interface` for object shapes;
  - explicit return types on exported functions;
  - use `??` and `?.`, not `||` and `&&` shortcuts.
- **Tests** sit next to the code (`x.ts` → `x.test.ts`), use Arrange / Act / Assert, use `@faker-js/faker` for data, and prefer rules that hold for any input over a few fixed values. When adding a test, break the code briefly to see it fail.
- **Commits** are small conventional commits (`feat(hero): …`, `fix(header): …`), one logical change each, and every commit passes `pnpm check`.
- **No new dependency** without agreeing on it first.

## Gotchas

- **`ssr: false` means there is no runtime server.** Route `loader`s and `action`s don't run on Netlify. Everything a page needs must be known at build time.
- **Netlify modifies the HTML.** It inserts a comment into `<head>` and a script after `</html>`. A comment or text node in `<head>` breaks hydration (React error 418), so `app/lib/cleanHead.ts` removes them before hydration. Keep that script last in `<head>`, and never render comments or text into `<head>`. `e2e/hydration.spec.ts` guards this.
- **Unknown URLs** are served `__spa-fallback.html` with a 404 status (`netlify.toml`). Its body is empty, so the `ErrorBoundary` renders only after hydration.
- **`pnpm preview` doesn't behave like Netlify.** Vite preview answers unknown paths with `index.html` (the homepage), not the fallback. Don't test 404 behaviour there.
- **Only one Vite preview can run per project.** Stop any running `pnpm preview` before `pnpm e2e`, which starts its own.
- **Absolute URLs** come from `VITE_SITE_URL`, through `resolveSiteUrl`. It is unset locally (production origin) and set to `$URL` on Netlify. An invalid value fails the build on purpose.
- **Radix Dialog's scroll lock lives in `Dialog.Overlay`.** Keep the overlay rendered, even when it's transparent.
- **`motion` transitions per value don't inherit shared timing.** When a value has its own transition, spread the shared one into it (see `RailPulses.tsx`).
- **New custom utilities** (`text-*`, `duration-*` and so on) must be registered in `app/lib/cn.ts`. Otherwise `tailwind-merge` may drop them as conflicts.
- **Version pins are deliberate:**
  - TypeScript `~6.0` (typescript-eslint supports TypeScript below 6.1);
  - ESLint 9 (jsx-a11y doesn't support 10);
  - Vite `~8.4.2` (pnpm's minimum release age).

  Don't bump them without checking these limits.
