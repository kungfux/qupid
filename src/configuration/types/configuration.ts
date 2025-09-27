import type { Section } from './section';
import type { Site } from './site';
import type { Theme } from './theme';

export interface Configuration {
  theme?: Theme;
  site: Site;
  sections?: Record<string, Section>;
}
