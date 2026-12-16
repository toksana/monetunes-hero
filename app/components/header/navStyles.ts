/** Shared class strings for header links, so desktop and mobile stay in sync. */

export const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export const NAV_LINK = `rounded-sm px-3 py-2 text-sm font-medium text-fg-secondary transition-colors duration-fast ease-out-brand hover:text-fg-primary ${FOCUS_RING}`;

export const CALCULATOR_PILL = `rounded-sm border border-accent/18 bg-accent/6 font-semibold text-accent transition-colors duration-fast ease-out-brand hover:bg-accent/10 ${FOCUS_RING}`;

export const ICON_BUTTON = `inline-flex size-10 items-center justify-center rounded-sm text-fg-primary transition-colors duration-fast hover:bg-line/6 ${FOCUS_RING}`;
