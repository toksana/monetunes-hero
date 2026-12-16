import { Reveal } from '~/components/motion/Reveal';
import type { HeroContent } from '~/content/home';

interface HeroCopyProps {
  headline: HeroContent['headline'];
  subtitle: string;
  titleId: string;
}

export const HeroCopy = ({ headline, subtitle, titleId }: HeroCopyProps) => (
  <>
    <h1
      id={titleId}
      className="max-w-2xl text-5xl leading-display font-extrabold tracking-tight text-balance text-fg-primary md:text-6xl lg:text-7xl"
    >
      {headline.lead} <span className="text-accent">{headline.highlight}</span>
      {headline.tail}
    </h1>
    {/* The h1 is the LCP element: it is never animated or hidden. */}
    <Reveal order={0}>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg">
        {subtitle}
      </p>
    </Reveal>
  </>
);
