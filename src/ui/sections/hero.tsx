import type { HeroSection } from '@/configuration/types/sections/hero-section';
import { Button } from '@/ui/components/button';
import { Image } from '../components/image';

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
      className="flex flex-col md:flex-row gap-16 items-center justify-center text-center my-16"
    >
      {image && (
        <div className="relative w-3/4 md:w-1/2 h-auto rounded-lg">
          <div className="absolute inset-0 rounded-lg ring-8 blur-md" />
          <Image props={image} className="relative z-10 rounded-lg" />
        </div>
      )}
      {(title || subtitle) && (
        <div className="max-w-2xl">
          {title && <h1 className="text-5xl font-bold mb-4">{title}</h1>}
          {subtitle && <p className="text-xl mb-6">{subtitle}</p>}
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
