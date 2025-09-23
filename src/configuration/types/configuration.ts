import type { Section } from '../Section';
import type { Site } from './site';

export interface Configuration {
  site: Site;
  sections?: Record<string, Section>;
}
