import { resolveHref } from '@/href';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children?: React.ReactNode;
}

export function Link({ href, className, children, ...rest }: LinkProps) {
  const resolvedHref = resolveHref(href);

  return (
    <a href={resolvedHref} className={className} {...rest}>
      {children}
    </a>
  );
}
