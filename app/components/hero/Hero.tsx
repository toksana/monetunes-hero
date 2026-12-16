import type { ReactNode } from 'react';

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
}

export const Hero = ({ content, illustration }: HeroProps) => (
  <section aria-labelledby={TITLE_ID} className="relative">
    <div className="mx-auto flex max-w-7xl flex-col px-6 pt-28 pb-12 md:pt-32 lg:min-h-svh lg:justify-center lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">
        <div>
          <HeroCopy headline={content.headline} subtitle={content.subtitle} titleId={TITLE_ID} />
          <div className="mt-8 max-w-xl">
            <ArtistSearchForm copy={content.search} />
            <div className="mt-2 flex flex-col gap-6">
              <TrustRow points={content.trustPoints} />
              <DemoPrompt {...content.demo} />
            </div>
          </div>
        </div>
        {illustration}
      </div>
    </div>
  </section>
);
