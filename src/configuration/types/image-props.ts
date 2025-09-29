export const ImageInvert = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export type ImageInvert = (typeof ImageInvert)[keyof typeof ImageInvert];

export interface ImageProps {
  href?: string;
  fa?: string;
  'invert-on'?: ImageInvert;
}
