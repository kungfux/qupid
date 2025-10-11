import type { HeaderSection } from '@/configuration/types/sections/header-section';
import { cn } from '@/lib/utils';
import { Image } from '@/ui/components/image';
import { Link } from '@/ui/components/link';
import { Markdown } from '@/ui/components/markdown';
import { Sheet, SheetContent, SheetTrigger } from '@/ui/components/sheet';
import { ThemeToggle } from '@/ui/components/theme-toggle';
import { TextTooltip } from '@/ui/components/tooltip';
import { MenuIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Header({ logo, title, links }: HeaderSection) {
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
    <header className="sticky flex top-0 min-h-12 w-full shadow-xs border-b items-center justify-between px-4 lg:px-32 py-4 z-50 bg-background text-foreground">
      {isOverflowing && (
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="p-2">
            <TextTooltip text="Open Menu">
              <MenuIcon className="h-5 w-5" aria-label="Menu" />
            </TextTooltip>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-3 px-6 py-6">
              {links &&
                Object.entries(links).map(([key, link]) => (
                  <Link
                    key={key}
                    href={link.href || '#'}
                    className="text-2xl font-medium hover:text-accent-foreground"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    {link.text}
                  </Link>
                ))}
            </div>
          </SheetContent>
        </Sheet>
      )}

      <Link
        href="/"
        className="flex items-center justify-center gap-2 text-sm min-h-8 min-w-0 hover:text-accent-foreground transition-all"
        aria-label="Home"
      >
        {logo && <Image image={logo} alt="logo" />}
        {title && (
          <Markdown
            content={`# ${title}`}
            className="font-bold overflow-hidden text-ellipsis whitespace-nowrap text-lg leading-none"
          />
        )}
      </Link>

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
              <Link
                key={key}
                href={link.href}
                tooltip={link.tooltip}
                className="inline-flex whitespace-nowrap items-center justify-center text-muted-foreground font-medium cursor-pointer h-8 px-3 hover:text-accent-foreground hover:border-b hover:border-b-accent-foreground transition-all"
              >
                {link.text}
              </Link>
            ))}
        </div>
      )}

      <ThemeToggle className="ml-4" />
    </header>
  );
}
