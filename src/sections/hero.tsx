import { Button } from '@/components/ui/button';
import type { ButtonProps } from '@/configuration/types/button-props';
import React from 'react';

interface HeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  primaryButton?: ButtonProps;
  secondaryButton?: ButtonProps;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  image,
  primaryButton,
  secondaryButton,
}) => {
  return (
    <section className="flex flex-col md:flex-row gap-16 items-center justify-center text-center mx-8 my-16">
      <div className="relative w-3/4 md:w-1/2 h-auto rounded-lg">
        <div className="absolute inset-0 rounded-lg shadow-[0_0_35px_#0ff] blur-xs" />
        <img
          src={image}
          alt="Hero image"
          className="relative z-10 rounded-lg"
        />
      </div>
      <div className="max-w-2xl">
        <h1 className="text-5xl font-bold mb-4">{title}</h1>
        <p className="text-xl mb-6">{subtitle}</p>
        <div className="flex gap-4 justify-center">
          <Button
            variant={'default'}
            size={'lg'}
            onClick={() => {
              window.location.href = primaryButton?.link || '#';
            }}
          >
            {primaryButton?.text}
          </Button>
          <Button
            variant={'secondary'}
            size={'lg'}
            onClick={() => {
              window.location.href = secondaryButton?.link || '#';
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
