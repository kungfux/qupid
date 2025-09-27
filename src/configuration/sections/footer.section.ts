import type { ImageProps } from '../types/image-props';
import type { LinkProps } from '../types/link-props';
import type { Section } from '../types/section';

export interface FooterSection extends Section {
  type: 'footer';
  logo?: ImageProps;
  title?: string;
  description?: string;
  copyright?: string;
  links?: Record<string, LinkProps>;
}
