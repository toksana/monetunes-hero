/**
 * All homepage copy and link targets, kept out of the components.
 *
 * Why constants when the site has one language:
 * 1. Content is separate from markup: a copy change never touches JSX, and a
 *    layout change never touches copy, so diffs stay readable.
 * 2. One source of truth: the same strings feed the UI, tests and SEO.
 * 3. CMS-ready: monetunes.com already serves assets from Contentful; this
 *    object is the shape a content model would take.
 *
 * No i18n library on purpose (YAGNI). If more languages arrive, this object
 * becomes one dictionary per locale with the same type.
 *
 * Header links point at the live site: this build is the homepage hero only,
 * and the other pages are not part of it.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderContent {
  skipToContent: string;
  homeLabel: string;
  primaryNavLabel: string;
  links: readonly NavLink[];
  useCases: { label: string; links: readonly NavLink[] };
  trailingLinks: readonly NavLink[];
  calculator: NavLink;
  bookDemo: string;
  signIn: NavLink;
  signUp: NavLink;
  mobileMenu: { open: string; close: string; title: string };
}

const LIVE_SITE = 'https://www.monetunes.com';
const APP = 'https://app.monetunes.com';

export const HEADER = {
  skipToContent: 'Skip to content',
  homeLabel: 'Monetunes home',
  primaryNavLabel: 'Main',
  links: [
    { label: 'Pricing', href: `${LIVE_SITE}/pricing` },
    { label: 'Partners', href: `${LIVE_SITE}/partners` },
    { label: 'How it works', href: `${LIVE_SITE}/how-it-works` },
  ],
  useCases: {
    label: 'Use Cases',
    links: [
      { label: 'For Booking Agencies', href: `${LIVE_SITE}/for/booking-agencies` },
      { label: 'For Management Agencies', href: `${LIVE_SITE}/for/management-agencies` },
      { label: 'For Songwriters', href: `${LIVE_SITE}/for/songwriters` },
      { label: 'For Record Labels', href: `${LIVE_SITE}/for/record-labels` },
      { label: 'For Producers', href: `${LIVE_SITE}/for/producers` },
      { label: 'For Artists', href: `${LIVE_SITE}/for/artists` },
    ],
  },
  trailingLinks: [{ label: 'Blog', href: `${LIVE_SITE}/blog` }],
  calculator: { label: 'Free Royalty Calculator', href: `${LIVE_SITE}/free-royalty-calculator` },
  bookDemo: 'Book a demo',
  signIn: { label: 'Sign in', href: `${APP}/login` },
  signUp: { label: 'Sign up', href: `${APP}/signup` },
  mobileMenu: {
    open: 'Open menu',
    close: 'Close menu',
    title: 'Site navigation',
  },
} as const satisfies HeaderContent;
