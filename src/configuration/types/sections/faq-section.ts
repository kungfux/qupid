import type { RepeatableSection } from './repeatable-section';

export const FAQ_SECTION_TYPE = 'faq' as const;

export interface FaqItem {
  question?: string;
  answer?: string;
}

export interface FaqSection extends RepeatableSection {
  type?: typeof FAQ_SECTION_TYPE;
  title?: string;
  subtitle?: string;
  items?: Array<FaqItem>;
}
