import { cn } from '@/lib/utils';
import { useTheme } from '@/theme-provider';
import { Button } from '@/ui/components/button';
import { Moon, Sun } from 'lucide-react';

import { TextTooltip } from './tooltip';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <TextTooltip text="Toggle theme">
      <Button
        variant="outline"
        size="icon"
        aria-label="Toggle theme"
        className={cn(
          className,
          'rounded-full cursor-pointer bg-secondary text-secondary-foreground dark:bg-secondary dark:text-secondary-foreground'
        )}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </TextTooltip>
  );
}
