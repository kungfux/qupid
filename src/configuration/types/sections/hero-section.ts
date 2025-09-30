import type { ButtonProps } from '../button-props';
import type { ImageProps } from '../image-props';
import type { RepeatableSection } from '../repeatable-section';

export const HERO_SECTION_TYPE = 'hero' as const;

export interface HeroSection extends RepeatableSection {
  type?: typeof HERO_SECTION_TYPE;
  title: string;
  subtitle: string;
  image?: ImageProps;
  'primary-button': ButtonProps;
  'secondary-button'?: ButtonProps;
}
