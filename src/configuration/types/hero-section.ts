import type { ButtonProps } from './button-props';
import type { Section } from './section';

export interface HeroSection extends Section {
  type: 'hero';
  title: string;
  subtitle: string;
  image?: string;
  'primary-button': ButtonProps;
  'secondary-button'?: ButtonProps;
}
