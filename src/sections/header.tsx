import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import type { LinkProps } from '@/configuration/types/link-props';
import { MenuIcon } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  logo?: string;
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

    window.addEventListener('resize', checkOverflow);

    checkOverflow();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, []);

  return (
    <header className="sticky top-0 min-h-12 w-full shadow-md flex items-center justify-between px-4 z-50 bg-background text-foreground">
      {isOverflowing && (
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="p-2">
            <MenuIcon className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[400px] sm:w-[540px]">
            <SheetHeader>
              <SheetTitle className="font-medium">Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-3 px-6 py-3">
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

      <a
        href="/"
        className="inline-flex whitespace-nowrap items-center justify-center text-sm rounded-xs h-8 px-3 hover:bg-accent hover:text-accent-foreground transition-all"
      >
        <div className="flex items-center gap-2">
          {logo && <img src={logo} alt="Logo" className="h-8 w-auto" />}
          {title && <h1 className="font-bold whitespace-nowrap text-2xl">{title}</h1>}
        </div>
      </a>

      <div
        ref={containerRef}
        className={`flex flex-row items-center gap-2 overflow-hidden flex-1 justify-center ${
          isOverflowing ? 'invisible' : ''
        }`}
      >
        {links &&
          Object.entries(links).map(([key, link]) => (
            <a
              key={key}
              href={link.href}
              className="inline-flex whitespace-nowrap items-center justify-center text-sm font-medium rounded-xs h-8 px-3 hover:bg-accent hover:text-accent-foreground transition-all"
            >
              {link.text}
            </a>
          ))}
      </div>

      <ThemeToggle className="ml-4" />
    </header>
  );
};

export default Header;
