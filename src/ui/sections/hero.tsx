import type { HeroSection } from '@/configuration/types/sections/hero-section';
import { Button } from '@/ui/components/button';
import { Image } from '@/ui/components/image';
import { Markdown } from '@/ui/components/markdown';

export default function Hero({
  id,
  title,
  subtitle,
  image,
  'primary-button': primaryButton,
  'secondary-button': secondaryButton,
}: HeroSection) {
  return (
    <section
      id={id}
      className="flex flex-col lg:flex-row gap-16 text-center items-center justify-center bg-background text-foreground py-4"
    >
      {image && image.href && (
        <div className="relative w-3/4 lg:w-auto h-auto rounded-lg">
          <div className="absolute inset-0 rounded-lg ring-2 blur-md" />
          <Image
            image={image}
            className="relative z-10 rounded-lg"
            alt="hero"
          />
        </div>
      )}
      {(title || subtitle) && (
        <div className="max-w-2xl">
          {title && (
            <Markdown
              content={`## ${title}`}
              className="text-5xl font-bold mb-4"
            />
          )}
          {subtitle && (
            <Markdown
              content={subtitle}
              className="text-xl text-muted-foreground mb-6"
            />
          )}
          {(primaryButton || secondaryButton) && (
            <div className="flex gap-4 justify-center">
              {primaryButton && (
                <Button
                  variant={'default'}
                  size={'xl'}
                  onClick={() => {
                    window.location.href = primaryButton.href || '#';
                  }}
                >
                  {primaryButton?.text}
                </Button>
              )}
              {secondaryButton && (
                <Button
                  variant={'secondary'}
                  size={'xl'}
                  onClick={() => {
                    window.location.href = secondaryButton?.href || '#';
                  }}
                >
                  {secondaryButton?.text}
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
