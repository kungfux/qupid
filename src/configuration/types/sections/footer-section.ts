import type { ImageProps } from '../image-props';
import type { LinkProps } from '../link-props';
import type { Section } from '../section';

export const FOOTER_SECTION_TYPE = 'footer' as const;

export interface FooterSection extends Section {
  type?: typeof FOOTER_SECTION_TYPE;
  logo?: ImageProps;
  title?: string;
  description?: string;
  copyright?: string;
  links?: Record<string, LinkProps>;
}
