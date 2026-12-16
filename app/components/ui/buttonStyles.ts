import { cn } from '~/lib/cn';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const BASE =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-sm font-semibold ' +
  'transition duration-fast ease-out-brand active:scale-98 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
  'disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-fg hover:bg-accent-press active:bg-accent-press',
  outline:
    'border border-line/22 bg-transparent text-fg-primary hover:border-line/32 hover:bg-surface-3',
  ghost: 'font-normal text-fg-muted hover:bg-line/6 hover:text-fg-secondary',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-control',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-7 text-sm',
};

/** Class string for anything that should look like a button (<button> or <a>). */
export const buttonClasses = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string =>
  cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className);

export const BUTTON_VARIANTS = Object.keys(VARIANTS) as ButtonVariant[];
export const BUTTON_SIZES = Object.keys(SIZES) as ButtonSize[];
