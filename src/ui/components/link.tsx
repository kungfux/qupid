import type { Link } from '@/configuration/types/items/link';
import { resolveHref } from '@/href';

import { TextTooltip } from './tooltip';

interface LinkProps
  extends Link,
    React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children?: React.ReactNode;
}

export function Link({
  href,
  tooltip,
  className,
  children,
  ...rest
}: LinkProps) {
  const resolvedHref = resolveHref(href);

  return (
    <TextTooltip text={tooltip}>
      <a href={resolvedHref} className={className} {...rest}>
        {children}
      </a>
    </TextTooltip>
  );
}
