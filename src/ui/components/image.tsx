import { type Image, ImageInvert } from '@/configuration/types/items/image';
import { cn } from '@/lib/utils';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import React from 'react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  image: Image;
  className?: string;
}

// @ts-expect-error injected at build time
const baseUrl = (__APP_CONFIG__ as Configuration).site?.['base-url'] || '';

export function Image({ image, className, ...rest }: ImageProps) {
  const { href, fa, 'invert-on': invertOn } = image;

  const isAbsolute = /^(?:[a-z]+:)?\/\//i.test(href || '');
  const fullHref = href && (isAbsolute ? href : `${baseUrl}/${href}`);
  const invert =
    invertOn === ImageInvert.LIGHT
      ? 'invert dark:invert-0'
      : invertOn === ImageInvert.DARK
        ? 'dark:invert invert-0'
        : '';

  return fullHref ? (
    <img src={fullHref} className={cn(className, invert)} {...rest} />
  ) : (
    <i className={cn(fa, invert, className)}></i>
  );
}
