import type { FooterSection } from '@/configuration/types/sections/footer-section';
import { cn } from '@/lib/utils';
import { Image } from '@/ui/components/image';

import { Markdown } from '../components/markdown';

const Footer = ({
  logo,
  title,
  description,
  copyright,
  links,
}: FooterSection) => {
  const copyrightRefined =
    copyright?.replaceAll('{year}', new Date().getFullYear().toFixed()) ||
    'All rights reserved.';

  return (
    <footer className="w-full border-t px-4 lg:px-32 py-4">
      <div className="flex flex-col md:flex-row w-full mx-auto justify-between items-center">
        <div className="flex flex-col items-center md:items-start gap-2 md:w-1/2 px-4">
          <a
            className="flex items-center justify-center gap-2 font-bold min-h-8 w-fit text-nowrap text-foreground hover:text-accent-foreground transition-all"
            href="/"
          >
            <Image props={logo} />
            <span className="text-lg leading-none">{title}</span>
          </a>
          {description && (
            <Markdown
              content={description}
              className="text-muted-foreground text-sm text-center md:text-left"
            />
          )}
        </div>

        <div className="flex flex-col items-center gap-2 mt-4 md:mt-0 md:items-end md:w-1/2 px-4">
          <div className="flex gap-4 md:my-0 flex-wrap">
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
          <Markdown
            content={copyrightRefined}
            className="text-muted-foreground text-xs text-center md:text-right"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
