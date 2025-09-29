import type { ImageProps } from '../image-props';
import type { LinkProps } from '../link-props';
import type { Section } from '../section';

export const HEADER_SECTION_TYPE = 'header' as const;

export interface HeaderSection extends Section {
  type?: typeof HEADER_SECTION_TYPE;
  logo?: ImageProps;
  title?: string;
  links?: Record<string, LinkProps>;
}
