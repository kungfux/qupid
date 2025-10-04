import type { Image } from '../items/image';
import type { Link } from '../items/link';
import type { Section } from './section';

export const HEADER_SECTION_TYPE = 'header' as const;

export interface HeaderSection extends Section {
  type?: typeof HEADER_SECTION_TYPE;
  logo?: Image;
  title?: string;
  links?: Record<string, Link>;
}
