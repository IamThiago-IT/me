import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string | { pathname?: string };
  children: ReactNode;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  locale?: string | false;
  passHref?: boolean;
  legacyBehavior?: boolean;
}

export default function Link({
  href,
  children,
  prefetch: _prefetch,
  replace: _replace,
  scroll: _scroll,
  shallow: _shallow,
  locale: _locale,
  passHref: _passHref,
  legacyBehavior: _legacyBehavior,
  onClick,
  ...props
}: LinkProps) {
  return (
    <a
      href={typeof href === 'string' ? href : '#'}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        // Navigation is out of scope for component tests and would reload the
        // Vitest iframe, so keep the anchor interactive but inert.
        event.preventDefault();
      }}
    >
      {children}
    </a>
  );
}
