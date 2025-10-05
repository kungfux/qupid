import { Markdown } from './markdown';

export function SectionTitle({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return title || subtitle ? (
    <div className="mb-8 text-center">
      {title && (
        <Markdown content={title} className="text-3xl font-bold mb-4" />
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
