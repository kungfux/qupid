import type { ButtonProps } from '../types/button-props';
import type { Section } from '../types/section';

export interface HeroSection extends Section {
  type: 'hero';
  title: string;
  subtitle: string;
  image?: string;
  'primary-button': ButtonProps;
  'secondary-button'?: ButtonProps;
}
