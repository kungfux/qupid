import type { FooterSection } from '@/configuration/types/sections/footer-section';
import { Image } from '@/ui/components/image';
import { Link } from '@/ui/components/link';
import { Markdown } from '@/ui/components/markdown';

export default function Footer({
  logo,
  title,
  description,
  links,
  copyright,
}: FooterSection) {
  const copyrightRefined =
    copyright?.replaceAll('{year}', new Date().getFullYear().toFixed()) ||
    'All rights reserved.';

  return (
    <footer className="w-full border-t px-4 lg:px-32 py-4 bg-background text-foreground">
      <div className="flex flex-col md:flex-row w-full mx-auto justify-between items-center">
        <div className="flex flex-col items-center md:items-start gap-2 md:w-1/2 px-4 max-w-full">
          <Link
            className="flex items-center justify-center gap-2 font-bold min-h-8 max-w-full text-foreground hover:text-accent-foreground transition-all"
            href="/"
          >
            {logo && <Image image={logo} alt="logo" />}
            {title && (
              <Markdown
                content={title}
                className="text-lg overflow-hidden text-ellipsis whitespace-nowrap max-w-full leading-none"
              />
            )}
          </Link>
          {description && (
            <Markdown
              content={description}
              className="text-muted-foreground text-sm text-center md:text-left"
            />
          )}
        </div>

        <div className="flex flex-col items-center gap-2 mt-4 md:mt-0 md:items-end md:w-1/2 px-4">
          <div className="flex gap-4 md:my-0 flex-wrap justify-center md:justify-end">
            {links &&
              Object.entries(links).map(([key, link]) => (
                <Link
                  key={key}
                  href={link.href}
                  tooltip={link.tooltip}
                  aria-label={key}
                  className="inline-flex whitespace-nowrap items-center justify-center text-sm font-medium cursor-pointer min-h-8 text-foreground hover:text-accent-foreground transition-all"
                >
                  {link.text ? (
                    link.text
                  ) : (
                    <Image image={{ fa: link.icon }} className="fa-2x" />
                  )}
                </Link>
              ))}
          </div>
          {copyright && (
            <Markdown
              content={copyrightRefined}
              className="text-muted-foreground text-xs text-center md:text-right"
            />
          )}
        </div>
      </div>
    </footer>
  );
}
