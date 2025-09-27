import type { ImageProps } from '../types/image-props';
import type { LinkProps } from '../types/link-props';
import type { Section } from '../types/section';

export interface HeaderSection extends Section {
  type: 'header';
  logo?: ImageProps;
  title?: string;
  links?: Record<string, LinkProps>;
}
