import type { HeroSection } from '@/configuration/types/sections/hero-section';
import { Button } from '@/ui/components/button';

import { Image } from '../components/image';
import { Markdown } from '../components/markdown';

const Hero = ({
  id,
  title,
  subtitle,
  image,
  ['primary-button']: primaryButton,
  ['secondary-button']: secondaryButton,
}: HeroSection) => {
  return (
    <section
      id={id}
      className="flex flex-col lg:flex-row gap-16 text-center items-center justify-center"
    >
      {image && image.href && (
        <div className="relative w-3/4 lg:w-auto h-auto rounded-lg">
          <div className="absolute inset-0 rounded-lg ring-2 blur-md" />
          <Image props={image} className="relative z-10 rounded-lg" />
        </div>
      )}
      {(title || subtitle) && (
        <div className="max-w-2xl">
          {title && <h1 className="text-5xl font-bold mb-4">{title}</h1>}
          {subtitle && (
            <Markdown content={subtitle} className='text-xl text-muted-foreground mb-6' />
            // <p className="text-xl text-muted-foreground mb-6">{subtitle}</p>
          )}
          {(primaryButton || secondaryButton) && (
            <div className="flex gap-4 justify-center">
              {primaryButton && (
                <Button
                  variant={'default'}
                  size={'lg'}
                  onClick={() => {
                    window.location.href = primaryButton?.href || '#';
                  }}
                >
                  {primaryButton?.text}
                </Button>
              )}
              {secondaryButton && (
                <Button
                  variant={'secondary'}
                  size={'lg'}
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
};

export default Hero;
