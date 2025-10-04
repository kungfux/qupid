import type { Section } from './sections/section';
import type { Site } from './site';
import type { Theme } from './theme';

export interface Configuration {
  theme?: Theme;
  site: Site;
  sections?: Record<string, Section>;
}
