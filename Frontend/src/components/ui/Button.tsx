import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'sm';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  href?: never;
  onClick?: () => void;
}

interface AnchorButtonProps extends BaseProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
}

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size === 'sm' ? 'btn--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} className={classes} onClick={rest.onClick}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a
        href={rest.href}
        className={classes}
        target={rest.target}
        rel={rest.rel}
        onClick={rest.onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      className={classes}
      onClick={rest.onClick}
      disabled={rest.disabled}
    >
      {children}
    </button>
  );
}
