import * as NavigationMenu from '@radix-ui/react-navigation-menu';

import { ChevronDownIcon } from '~/components/icons';
import type { HeaderContent, NavLink } from '~/content/home';
import { cn } from '~/lib/cn';

import { CALCULATOR_PILL, FOCUS_RING, NAV_LINK } from './navStyles';

interface DesktopNavProps {
  content: HeaderContent;
}

const TopLink = ({ link }: { link: NavLink }) => (
  <NavigationMenu.Item>
    <NavigationMenu.Link href={link.href} className={cn('block', NAV_LINK)}>
      {link.label}
    </NavigationMenu.Link>
  </NavigationMenu.Item>
);

const UseCasesItem = ({ label, links }: HeaderContent['useCases']) => (
  <NavigationMenu.Item className="relative">
    <NavigationMenu.Trigger className={cn('group flex items-center gap-1', NAV_LINK)}>
      {label}
      <ChevronDownIcon className="duration-base ease-out-brand size-3.5 transition-transform group-data-[state=open]:rotate-180" />
    </NavigationMenu.Trigger>
    <NavigationMenu.Content className="border-line/10 bg-surface-2 motion-safe:data-[state=closed]:animate-dropdown-out motion-safe:data-[state=open]:animate-dropdown-in absolute top-full left-0 mt-2 w-110 rounded-md border p-2 shadow-2xl">
      <ul className="grid grid-cols-2 gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <NavigationMenu.Link
              href={link.href}
              className={cn(
                'text-fg-primary duration-fast hover:bg-line/6 block rounded-sm p-3 text-sm font-medium transition-colors',
                FOCUS_RING,
              )}
            >
              {link.label}
            </NavigationMenu.Link>
          </li>
        ))}
      </ul>
    </NavigationMenu.Content>
  </NavigationMenu.Item>
);

/** Desktop (lg+) primary navigation. Radix handles keyboard, hover intent and aria-expanded. */
export const DesktopNav = ({ content }: DesktopNavProps) => (
  <NavigationMenu.Root aria-label={content.primaryNavLabel} className="hidden lg:block">
    <NavigationMenu.List className="flex items-center gap-1 whitespace-nowrap">
      {content.links.map((link) => (
        <TopLink key={link.href} link={link} />
      ))}
      <UseCasesItem {...content.useCases} />
      {content.trailingLinks.map((link) => (
        <TopLink key={link.href} link={link} />
      ))}
      <NavigationMenu.Item className="ml-1">
        <NavigationMenu.Link
          href={content.calculator.href}
          className={cn('block px-2.5 py-1 text-sm', CALCULATOR_PILL)}
        >
          {content.calculator.label}
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
