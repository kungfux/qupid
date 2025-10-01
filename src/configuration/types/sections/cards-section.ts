import type { RepeatableSection } from '../repeatable-section';

export const CARDS_SECTION_TYPE = 'cards' as const;

export interface Card {
  title?: string;
  description?: string;
  icon?: string;
}

export interface CardsSection extends RepeatableSection {
  type?: typeof CARDS_SECTION_TYPE;
  title?: string;
  subtitle?: string;
  cards?: Array<Card>;
}
