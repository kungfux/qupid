import { Button } from '@/components/ui/button';
import type { ButtonProps } from '@/configuration/types/button-props';
import React from 'react';

interface HeroProps {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  primaryButton?: ButtonProps;
  secondaryButton?: ButtonProps;
}

const Hero: React.FC<HeroProps> = ({
  id,
  title,
  subtitle,
  image,
  primaryButton,
  secondaryButton,
}) => {
  return (
    <section id={id} className="flex flex-col md:flex-row gap-16 items-center justify-center text-center mx-4 my-16">
      {image && (
        <div className="relative w-3/4 md:w-1/2 h-auto rounded-lg">
          <div className="absolute inset-0 rounded-lg ring-8 blur-md" />
          <img
            src={image}
            className="relative z-10 rounded-lg"
          />
        </div>
      )}
      <div className="max-w-2xl">
        <h1 className="text-5xl font-bold mb-4">{title}</h1>
        <p className="text-xl mb-6">{subtitle}</p>
        <div className="flex gap-4 justify-center">
          <Button
            variant={'default'}
            size={'lg'}
            onClick={() => {
              window.location.href = primaryButton?.href || '#';
            }}
          >
            {primaryButton?.text}
          </Button>
          <Button
            variant={'secondary'}
            size={'lg'}
            onClick={() => {
              window.location.href = secondaryButton?.href || '#';
            }}
          >
            {secondaryButton?.text}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
