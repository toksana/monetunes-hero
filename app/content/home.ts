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

export interface HeroContent {
  headline: { lead: string; highlight: string; tail: string };
  subtitle: string;
  search: {
    label: string;
    placeholder: string;
    submit: string;
    submitting: string;
    artistDetected: string;
    errors: { empty: string; notAnArtist: (type: string) => string };
    submitted: string;
  };
  trustPoints: readonly string[];
  demo: { prompt: string; cta: string };
  network: { label: string; moreSocieties: string };
}

export const HERO = {
  headline: { lead: 'Find royalties you’re', highlight: 'owed', tail: '.' },
  subtitle:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
  search: {
    label: 'Artist name or Spotify link',
    placeholder: 'Artist name or Spotify link',
    submit: 'Find my royalties',
    submitting: 'Estimating…',
    artistDetected: 'Spotify artist link recognised',
    errors: {
      empty: 'Enter an artist name or paste a Spotify artist link.',
      notAnArtist: (type) =>
        `That’s a Spotify ${type} link. Paste the artist’s profile link instead.`,
    },
    // UI-only build: be honest that nothing was sent. Kept to one line so the
    // confirmation does not shift the layout.
    submitted: 'Demo only: nothing was sent. The live product starts your estimate here.',
  },
  // Facts from the live site's own meta description; no new claims.
  trustPoints: ['No upfront fee', 'No subscription', 'Keep 100% ownership'],
  demo: { prompt: 'Label, publisher or manager?', cta: 'Book a demo' },
  network: {
    label:
      'Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC and 200+ collection societies worldwide',
    moreSocieties: '200+',
  },
} as const satisfies HeroContent;

export interface SocietyMarqueeContent {
  label: string;
}

export const SOCIETY_MARQUEE = {
  label: 'We reconcile across 200+ societies',
} as const satisfies SocietyMarqueeContent;
