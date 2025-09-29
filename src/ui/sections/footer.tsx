import type { ImageProps } from '@/configuration/types/image-props';
import type { LinkProps } from '@/configuration/types/link-props';
import { cn } from '@/lib/utils';
import { Image } from '@/ui/components/image';
import type React from 'react';

export interface FooterProps {
  logo?: ImageProps;
  title?: string;
  description?: string;
  copyright?: string;
  links?: Record<string, LinkProps>;
}

const Footer: React.FC<FooterProps> = ({
  logo,
  title,
  description,
  copyright,
  links,
}) => {
  return (
    <footer className="w-full border-t py-4">
      <div className="flex flex-col md:flex-row w-full md:max-w-3/4 mx-auto justify-between items-center">
        <div className="flex flex-col items-center md:items-start gap-2 md:w-1/2 px-4">
          <a
            className="flex items-center justify-center gap-2 font-bold min-h-8 w-fit text-nowrap text-foreground hover:text-accent-foreground transition-all"
            href="/"
          >
            <Image props={logo} />
            <span className="text-lg leading-none">{title}</span>
          </a>
          {description && (
            <p className="text-muted-foreground text-md">{description}</p>
          )}
        </div>

        <div className="flex flex-col items-center gap-2 md:items-end md:w-1/2 px-4">
          <div className="flex gap-4 my-4 md:my-0 flex-wrap">
            {links &&
              Object.entries(links).map(([key, link]) => (
                <a
                  key={key}
                  href={link.href}
                  className="inline-flex whitespace-nowrap items-center justify-center text-sm font-medium cursor-pointer min-h-8 text-foreground hover:text-accent-foreground transition-all"
                >
                  {link.text ? (
                    link.text
                  ) : (
                    <i className={cn('fa-2x', link.icon)}></i>
                  )}
                </a>
              ))}
          </div>
          <p className="text-muted-foreground text-xs">
            {copyright?.replaceAll(
              '{year}',
              new Date().getFullYear().toFixed()
            ) || 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
