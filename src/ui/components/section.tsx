import { cn } from '@/lib/utils';

import { Markdown } from './markdown';

export function Section({
  id,
  title,
  subtitle,
  className,
  children,
}: {
  id: string;
  title?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        'flex flex-col gap-3 items-center justify-center bg-background text-foreground py-4',
        className
      )}
    >
      {(title || subtitle) && (
        <div className="mb-8 text-center">
          {title && (
            <Markdown
              content={`## ${title}`}
              className="text-3xl font-bold mb-4"
            />
          )}
          {subtitle && (
            <Markdown
              content={subtitle}
              className="text-lg text-muted-foreground"
            />
          )}
        </div>
      )}
      {children}
    </section>
  );
}
