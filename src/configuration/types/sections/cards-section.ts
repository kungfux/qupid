import type { CardProps } from '../card-props';
import type { RepeatableSection } from '../repeatable-section';

export const CARDS_SECTION_TYPE = 'cards' as const;

export interface CardsSection extends RepeatableSection {
  type?: typeof CARDS_SECTION_TYPE;
  title?: string;
  description?: string;
  cards?: Array<CardProps>;
}
