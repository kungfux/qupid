import type { Section } from './section';
import type { Site } from './site';

export interface Configuration {
  site: Site;
  sections?: Record<string, Section>;
}
