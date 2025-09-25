import type { LinkProps } from './link-props';
import type { Section } from './section';

export interface HeaderSection extends Section {
  type: 'header';
  logo?: string;
  title?: string;
  links?: Record<string, LinkProps>;
}
