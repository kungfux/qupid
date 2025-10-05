import { type Image, ImageInvert } from '@/configuration/types/items/image';
import { cn } from '@/lib/utils';

interface ImageProps {
  image: Image;
  className?: string;
}

export function Image({ image, className }: ImageProps) {
  const { href, fa, 'invert-on': invertOn } = image;
  const invert =
    invertOn === ImageInvert.LIGHT
      ? 'invert dark:invert-0'
      : invertOn === ImageInvert.DARK
        ? 'dark:invert invert-0'
        : '';

  return href ? (
    <img src={href} className={cn(className, invert)} />
  ) : (
    <i className={cn(fa, invert, className)}></i>
  );
}
