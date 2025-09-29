import type { CardProps } from '../types/card-props';
import type { Section } from '../types/section';

export interface CardsSection extends Section {
  type: 'cards';
  title?: string;
  description?: string;
  cards?: Array<CardProps>;
}
