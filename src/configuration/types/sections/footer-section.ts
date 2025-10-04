import type { Image } from '../items/image';
import type { Link } from '../items/link';
import type { Section } from './section';

export const FOOTER_SECTION_TYPE = 'footer' as const;

export interface FooterSection extends Section {
  type?: typeof FOOTER_SECTION_TYPE;
  logo?: Image;
  title?: string;
  description?: string;
  copyright?: string;
  links?: Record<string, Link>;
}
