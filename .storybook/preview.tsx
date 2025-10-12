import type { Preview, StoryContext, StoryFn } from '@storybook/react-vite';

import '../src/index.css';
import { DualThemeWrapper } from './dual-theme-wrapper';

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Theme',
    toolbar: {
      title: 'Theme',
      icon: 'mirror',
      items: [
        { title: 'System', value: 'system' },
        { title: 'Light', value: 'light' },
        { title: 'Dark', value: 'dark' },
      ],
      dynamicTitle: true,
    },
  },
  dualMode: {
    name: 'Dual Theme Mode',
    description: 'Enable dual theme mode',
    toolbar: {
      title: 'Dual Theme Mode',
      icon: 'sidebar',
      items: [
        { title: 'Off', value: 'off' },
        { title: 'On', value: 'on' },
      ],
    },
  },
  initialGlobals: {
    theme: 'system',
    dualMode: 'off',
  },
};

export const argTypes = {
  id: { table: { disable: true } },
  type: { table: { disable: true } },
};

const preview: Preview = {
  decorators: [
    (Story: StoryFn, context: StoryContext) => {
      const prefferedTheme = window.matchMedia('(prefers-color-scheme: dark)')
        .matches
        ? 'dark'
        : 'light';

      const theme =
        context.globals.theme === 'system'
          ? prefferedTheme
          : context.globals.theme;
      const isDualMode = context.globals.dualMode === 'on';

      return isDualMode ? (
        <DualThemeWrapper>{Story(context.args, context)}</DualThemeWrapper>
      ) : (
        <div className={`h-screen w-screen bg-background ${theme}`}>
          {Story(context.args, context)}
        </div>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
