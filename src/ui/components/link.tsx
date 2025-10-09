interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children?: React.ReactNode;
}

// @ts-expect-error injected at build time
const baseUrl = (__APP_CONFIG__ as Configuration).site?.['base-url'] || '/';

export function Link({ href, className, children, ...rest }: LinkProps) {
  const isAbsolute = /^(?:[a-z]+:)?\/\//i.test(href);
  const isMailto = href.startsWith('mailto:');
  const isTel = href.startsWith('tel:');

  const fullHref =
    isAbsolute || isMailto || isTel
      ? href
      : `${baseUrl}/${href}`.replace(/\/\/+/g, '/').replace(':/', '://');

  return (
    <a href={fullHref} className={className} {...rest}>
      {children}
    </a>
  );
}
