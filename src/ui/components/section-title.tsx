import { Markdown } from './markdown';

interface SectionTitleProps {
  title?: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return title || subtitle ? (
    <div className="mb-8 text-center">
      {title && (
        <Markdown content={`## ${title}`} className="text-3xl font-bold mb-4" />
      )}
      {subtitle && (
        <Markdown
          content={subtitle}
          className="text-lg text-muted-foreground"
        />
      )}
    </div>
  ) : null;
}
