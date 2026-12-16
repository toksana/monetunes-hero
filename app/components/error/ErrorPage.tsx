import { Logo } from '~/components/header/Logo';
import { ButtonLink } from '~/components/ui/Button';
import type { ErrorPageCopy } from '~/content/errors';

interface ErrorPageProps {
  copy: ErrorPageCopy;
  siteName: string;
  homeLabel: string;
}

/**
 * Full-page error screen for the root error boundary. Unknown URLs reach it
 * through the SPA fallback (served with a 404 status by netlify.toml). The
 * title and robots tags are rendered here (React 19 hoists them into <head>),
 * because route meta() does not run for errors.
 */
export const ErrorPage = ({ copy, siteName, homeLabel }: ErrorPageProps) => (
  <>
    <title>{`${copy.title} | ${siteName}`}</title>
    <meta name="robots" content="noindex" />
    <div className="mx-auto flex min-h-svh max-w-7xl flex-col px-6">
      <header className="flex h-16 items-center md:h-20">
        <Logo label={homeLabel} />
      </header>
      <main className="flex flex-1 flex-col items-start justify-center pb-24">
        <h1 className="text-4xl leading-display font-extrabold tracking-tight md:text-6xl">
          {copy.heading}
        </h1>
        <p className="mt-4 max-w-md text-lg text-fg-secondary">{copy.body}</p>
        <ButtonLink href="/" size="lg" className="mt-8">
          {copy.cta}
        </ButtonLink>
      </main>
    </div>
  </>
);
