import type { RepeatableSection } from './repeatable-section';

export const TERMINAL_SECTION_TYPE = 'terminal' as const;

export interface TerminalWindow {
  title?: string;
  code: string;
  prompt?: boolean;
}

export interface TerminalSection extends RepeatableSection {
  type?: typeof TERMINAL_SECTION_TYPE;
  title: string;
  subtitle?: string;
  window: TerminalWindow;
}
