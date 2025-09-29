import type { ImageProps } from '@/configuration/types/image-props';
import type { LinkProps } from '@/configuration/types/link-props';
import { cn } from '@/lib/utils';
import { Image } from '@/ui/components/image';
import { Sheet, SheetContent, SheetTrigger } from '@/ui/components/sheet';
import { ThemeToggle } from '@/ui/components/theme-toggle';
import { MenuIcon } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  logo?: ImageProps;
  title?: string;
  links?: Record<string, LinkProps>;
}

const Header: React.FC<HeaderProps> = ({ logo, title, links }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      const el = containerRef.current;
      if (el) {
        setIsOverflowing(el.scrollWidth > el.clientWidth);
      }
    };

    const observer = new ResizeObserver(checkOverflow);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <header className="sticky top-0 min-h-12 w-full shadow-xs border-b flex items-center justify-between px-4 py-4 z-50 bg-background text-foreground">
      {isOverflowing && (
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="p-2">
            <MenuIcon className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-3 px-6 py-6">
              {links &&
                Object.entries(links).map(([key, link]) => (
                  <a
                    key={key}
                    href={link.href || '#'}
                    className="text-2xl font-medium hover:text-accent-foreground"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    {link.text}
                  </a>
                ))}
            </div>
          </SheetContent>
        </Sheet>
      )}

      {(logo || title) && (
        <a
          href="/"
          className="inline-flex whitespace-nowrap items-center justify-center gap-2 text-sm min-h-8 hover:text-accent-foreground transition-all"
        >
          {(logo?.href || logo?.fa) && <Image props={logo} className="pr-3" />}
          {title && (
            <h1 className="font-bold whitespace-nowrap text-lg leading-none">
              {title}
            </h1>
          )}
        </a>
      )}

      {links && (
        <div
          ref={containerRef}
          className={cn(
            'flex flex-row items-center gap-2 overflow-hidden flex-1 justify-center',
            isOverflowing ? 'invisible' : ''
          )}
        >
          {links &&
            Object.entries(links).map(([key, link]) => (
              <a
                key={key}
                href={link.href}
                className="inline-flex whitespace-nowrap items-center justify-center text-sm font-medium cursor-pointer h-8 px-3 hover:text-accent-foreground hover:border-b hover:border-b-accent-foreground transition-all"
              >
                {link.text}
              </a>
            ))}
        </div>
      )}

      <ThemeToggle className="ml-4" />
    </header>
  );
};

export default Header;
