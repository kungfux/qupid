import type { RepeatableSection } from '../repeatable-section';

export const STEPS_SECTION_TYPE = 'steps' as const;

export interface Step {
  title: string;
  description?: string;
}

export interface StepsSection extends RepeatableSection {
  type?: typeof STEPS_SECTION_TYPE;
  title: string;
  subtitle: string;
  steps: Array<Step>;
}
