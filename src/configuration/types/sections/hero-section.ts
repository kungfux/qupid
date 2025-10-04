import type { Button } from '../items/button';
import type { Image } from '../items/image';
import type { RepeatableSection } from './repeatable-section';

export const HERO_SECTION_TYPE = 'hero' as const;

export interface HeroSection extends RepeatableSection {
  type?: typeof HERO_SECTION_TYPE;
  title: string;
  subtitle: string;
  image?: Image;
  'primary-button': Button;
  'secondary-button'?: Button;
}
