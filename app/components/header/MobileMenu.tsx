import * as Dialog from '@radix-ui/react-dialog';

import { ChevronDownIcon, CloseIcon, MenuIcon } from '~/components/icons';
import { Button, ButtonLink } from '~/components/ui/Button';
import type { HeaderContent, NavLink } from '~/content/home';
import { cn } from '~/lib/cn';

import { Logo } from './Logo';
import { CALCULATOR_PILL, FOCUS_RING, ICON_BUTTON } from './navStyles';

const MENU_LINK = cn(
  'block rounded-sm px-4 py-3 text-base text-fg-secondary transition-colors duration-fast hover:bg-line/6 hover:text-fg-primary',
  FOCUS_RING,
);

const MenuLink = ({ link, className }: { link: NavLink; className?: string }) => (
  <li>
    <a href={link.href} className={cn(MENU_LINK, className)}>
      {link.label}
    </a>
  </li>
);

/** Use Cases as a native disclosure: keyboard and screen reader support for free. */
const UseCasesDisclosure = ({ label, links }: HeaderContent['useCases']) => (
  <li>
    <details className="group">
      <summary
        className={cn(
          MENU_LINK,
          'flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden',
        )}
      >
        {label}
        <ChevronDownIcon className="size-4 transition-transform duration-base ease-out-brand group-open:rotate-180" />
      </summary>
      <ul className="pb-2 pl-4">
        {links.map((link) => (
          <MenuLink key={link.href} link={link} className="py-2.5 text-sm" />
        ))}
      </ul>
    </details>
  </li>
);

interface MobileMenuProps {
  content: HeaderContent;
}

/**
 * Below lg: a full-screen dialog. Radix traps focus, closes on Esc, locks page
 * scroll and returns focus to the trigger (the live site's menu does none of
 * these). The scroll lock lives in Dialog.Overlay, so the overlay must be
 * rendered even though the full-screen content covers it.
 */
export const MobileMenu = ({ content }: MobileMenuProps) => (
  <Dialog.Root>
    <Dialog.Trigger aria-label={content.mobileMenu.open} className={ICON_BUTTON}>
      <MenuIcon className="size-6" />
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 lg:hidden" />
      <Dialog.Content
        aria-describedby={undefined}
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas motion-safe:data-[state=closed]:animate-sheet-out motion-safe:data-[state=open]:animate-sheet-in lg:hidden"
      >
        <Dialog.Title className="sr-only">{content.mobileMenu.title}</Dialog.Title>

        <div className="flex h-16 shrink-0 items-center gap-4 px-6">
          <Logo label={content.homeLabel} />
          <div className="ml-auto flex items-center gap-2">
            <ButtonLink href={content.signUp.href} variant="outline" size="sm">
              {content.signUp.label}
            </ButtonLink>
            <Dialog.Close aria-label={content.mobileMenu.close} className={ICON_BUTTON}>
              <CloseIcon className="size-6" />
            </Dialog.Close>
          </div>
        </div>

        <nav aria-label={content.primaryNavLabel} className="flex-1 px-4 pt-4 pb-6">
          <ul>
            {content.links.map((link) => (
              <MenuLink key={link.href} link={link} />
            ))}
            <UseCasesDisclosure {...content.useCases} />
            {content.trailingLinks.map((link) => (
              <MenuLink key={link.href} link={link} />
            ))}
          </ul>
          <a
            href={content.calculator.href}
            className={cn('mt-3 block px-4 py-3 text-base', CALCULATOR_PILL)}
          >
            {content.calculator.label}
          </a>
        </nav>

        <div className="grid gap-2 border-t border-line/10 px-4 py-4">
          <Button size="lg" fullWidth>
            {content.bookDemo}
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <ButtonLink href={content.signIn.href} variant="outline" size="lg">
              {content.signIn.label}
            </ButtonLink>
            <ButtonLink href={content.signUp.href} variant="outline" size="lg">
              {content.signUp.label}
            </ButtonLink>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
