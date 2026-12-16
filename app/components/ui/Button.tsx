import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { buttonClasses, type ButtonStyleOptions } from './buttonStyles';

type StyleProps = Omit<ButtonStyleOptions, 'className'>;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, StyleProps {}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement>, StyleProps {
  href: string;
  /** Required: a link needs accessible text. */
  children: ReactNode;
}

/** A <button>. Defaults to type="button" so it never submits a form by accident. */
export const Button = ({
  variant,
  size,
  fullWidth,
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={buttonClasses({ variant, size, fullWidth, className })}
    {...props}
  />
);

/** A link styled as a button, for navigation targets. */
export const ButtonLink = ({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...props
}: ButtonLinkProps) => (
  <a className={buttonClasses({ variant, size, fullWidth, className })} {...props}>
    {children}
  </a>
);
