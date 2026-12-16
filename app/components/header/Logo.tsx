import logoUrl from '~/assets/monetunes-logo.png';
import { cn } from '~/lib/cn';

import { FOCUS_RING } from './navStyles';

// Displayed at 28px tall; the file is 3× for sharp rendering on dense screens.
const LOGO_HEIGHT = 28;
const LOGO_WIDTH = 150;

interface LogoProps {
  label: string;
  className?: string;
}

export const Logo = ({ label, className }: LogoProps) => (
  <a href="/" aria-label={label} className={cn('flex shrink-0 rounded-sm', FOCUS_RING, className)}>
    <img src={logoUrl} alt="" width={LOGO_WIDTH} height={LOGO_HEIGHT} className="h-7 w-auto" />
  </a>
);
