import type { SocietyMarqueeContent } from '~/content/home';
import { cn } from '~/lib/cn';

import type { MarqueeLogo } from './marqueeSocieties';

const LABEL_ID = 'society-marquee-label';

interface LogoListProps {
  logos: readonly MarqueeLogo[];
  /** The second copy only fills the loop: hidden from assistive tech and under reduced motion. */
  duplicate?: boolean;
}

const LogoList = ({ logos, duplicate = false }: LogoListProps) => (
  <ul
    aria-hidden={duplicate || undefined}
    className={cn('flex shrink-0', duplicate && 'motion-reduce:hidden')}
  >
    {logos.map((logo) => (
      <li
        key={logo.slug}
        className="flex h-14 w-36 shrink-0 items-center justify-center md:h-20 md:w-44"
      >
        <img
          src={logo.src}
          alt={duplicate ? '' : logo.name}
          width={logo.width}
          height={logo.height}
          decoding="async"
          fetchPriority="low"
          className="max-h-full max-w-full object-contain opacity-70 brightness-0 invert transition-opacity duration-base hover:opacity-100"
        />
      </li>
    ))}
  </ul>
);

interface SocietyMarqueeProps {
  content: SocietyMarqueeContent;
  logos: readonly MarqueeLogo[];
}

/**
 * CSS-only infinite marquee: the track holds the list twice and slides by
 * half its width, so the loop has no seam. No JS, so it runs from the
 * pre-rendered HTML. It pauses on hover; under reduced motion it is a static,
 * edge-faded row. The copy uses the same image URLs, so it costs no requests.
 * Images are not lazy: loading="lazy" waits until each logo crosses the clip
 * edge, so logos would pop in mid-scroll. The set is small (about 60 KB).
 * fetchPriority="low" keeps them behind the font and scripts, and stops React
 * from adding a <link rel="preload"> to <head> for each logo.
 */
export const SocietyMarquee = ({ content, logos }: SocietyMarqueeProps) => (
  <section aria-labelledby={LABEL_ID} className="border-t border-line/8 pt-7 pb-10 md:pb-16">
    <h2
      id={LABEL_ID}
      className="text-eyebrow font-medium tracking-eyebrow text-fg-secondary uppercase"
    >
      {content.label}
    </h2>
    <div className="group mt-4 overflow-hidden mask-x-from-90% mask-x-to-100%">
      <div className="flex w-max group-hover:animation-paused motion-safe:animate-marquee">
        <LogoList logos={logos} />
        <LogoList logos={logos} duplicate />
      </div>
    </div>
  </section>
);
