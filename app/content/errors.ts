/**
 * Copy for the root error boundary. Kept with the rest of the site copy in
 * content/ (see home.ts for why copy lives outside components).
 */

export interface ErrorPageCopy {
  title: string;
  heading: string;
  body: string;
  cta: string;
}

export type ErrorKind = 'notFound' | 'unexpected';

export const ERROR_PAGE = {
  notFound: {
    title: 'Page not found',
    heading: 'This page doesn’t exist',
    body: 'The link may be broken, or the page may have moved.',
    cta: 'Back to the homepage',
  },
  unexpected: {
    title: 'Something went wrong',
    heading: 'Something went wrong',
    body: 'Please reload the page. If it keeps happening, try again later.',
    cta: 'Back to the homepage',
  },
} as const satisfies Record<ErrorKind, ErrorPageCopy>;
