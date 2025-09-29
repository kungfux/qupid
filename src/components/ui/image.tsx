import {
  ImageInvert,
  type ImageProps,
} from '@/configuration/types/image-props';
import { cn } from '@/lib/utils';

export function Image({
  props,
  className,
}: {
  props?: ImageProps;
  className?: string;
}) {
  const invert =
    props?.['invert-on'] === ImageInvert.LIGHT
      ? 'invert dark:invert-0'
      : props?.['invert-on'] === ImageInvert.DARK
        ? 'dark:invert invert-0'
        : '';

  return props && props?.href ? (
    <img src={props.href} className={cn('w-auto', invert)} />
  ) : (
    <i
      className={cn(
        'text-lg leading-none mt-[1px]',
        props?.fa,
        invert,
        className
      )}
    ></i>
  );
}
