import type { ReactNode } from 'react';

import { Reveal } from '~/components/motion/Reveal';
import type { HeroContent } from '~/content/home';

import { ArtistSearchForm } from './ArtistSearchForm';
import { DemoPrompt } from './DemoPrompt';
import { HeroCopy } from './HeroCopy';
import { TrustRow } from './TrustRow';

const TITLE_ID = 'hero-title';

interface HeroProps {
  content: HeroContent;
  /** Right-hand visual from lg up; stacks under the copy on phones and tablets. */
  illustration?: ReactNode;
  /** Strip under the hero (the society marquee); from lg up it sits at the bottom of the first screen. */
  footer?: ReactNode;
}

export const Hero = ({ content, illustration, footer }: HeroProps) => (
  <section aria-labelledby={TITLE_ID} className="relative">
    <div className="mx-auto flex max-w-7xl flex-col px-6 pt-28 md:pt-32 lg:min-h-svh lg:pt-24">
      <div className="grid flex-1 items-center gap-12 pb-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">
        <div>
          <HeroCopy headline={content.headline} subtitle={content.subtitle} titleId={TITLE_ID} />
          <div className="mt-8 max-w-xl">
            <Reveal order={1}>
              <ArtistSearchForm copy={content.search} />
            </Reveal>
            <div className="mt-2 flex flex-col gap-6">
              <Reveal order={2}>
                <TrustRow points={content.trustPoints} />
              </Reveal>
              <Reveal order={3}>
                <DemoPrompt {...content.demo} />
              </Reveal>
            </div>
          </div>
        </div>
        {illustration && <Reveal order={2}>{illustration}</Reveal>}
      </div>
      {footer && <Reveal order={4}>{footer}</Reveal>}
    </div>
  </section>
);
