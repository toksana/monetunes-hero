import { ButtonLink } from '~/components/ui/Button';
import type { HeaderContent } from '~/content/home';
import { useScrolled } from '~/hooks/useScrolled';
import { cn } from '~/lib/cn';

import { DesktopActions } from './DesktopActions';
import { DesktopNav } from './DesktopNav';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/** Pixels scrolled before the header gets its solid, blurred background. */
const SCROLL_THRESHOLD = 8;

interface SiteHeaderProps {
  content: HeaderContent;
  /** id of the main landmark, target of the skip link. */
  mainId: string;
}

export const SiteHeader = ({ content, mainId }: SiteHeaderProps) => {
  const scrolled = useScrolled(SCROLL_THRESHOLD);

  return (
    <header
      className={cn(
        'duration-base ease-out-brand fixed inset-x-0 top-0 z-40 border-b transition-colors',
        scrolled
          ? 'border-line/8 bg-canvas/80 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <a
        href={`#${mainId}`}
        className="bg-accent text-accent-fg sr-only rounded-sm px-4 py-2 text-sm font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        {content.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-6 md:gap-6">
        <Logo label={content.homeLabel} />
        <DesktopNav content={content} />
        <div className="ml-auto flex items-center gap-2">
          <DesktopActions content={content} />
          <div className="flex items-center gap-2 lg:hidden">
            <ButtonLink href={content.signUp.href} variant="outline" size="sm">
              {content.signUp.label}
            </ButtonLink>
            <MobileMenu content={content} />
          </div>
        </div>
      </div>
    </header>
  );
};
