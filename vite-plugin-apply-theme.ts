import type { Plugin } from 'vite';

import type { Theme } from './src/configuration/types/theme';

export default function applyTheme({ theme }: { theme: Theme }): Plugin {
  const pluginName = 'apply-theme';

  return {
    name: pluginName,

    transform(_code: string, id: string) {
      if (id.endsWith('index.css')) {
        const themeColors = theme.colors || {};
        const { dark = {}, ...lightColors } = themeColors;

        const lightVariables = Object.entries(lightColors)
          .map(([key, value]) => `  --${key}: ${value};`)
          .join('\n');

        const darkVariables = Object.entries(dark)
          .map(([key, value]) => `  --${key}: ${value};`)
          .join('\n');

        console.log('🌈 Applying theme colors (light):\n', lightVariables);
        console.log('🌑 Applying theme colors (dark):\n', darkVariables);

        const themeCss = `:root {\n${lightVariables}\n}\n\n.dark {\n${darkVariables}\n}\n`;

        return {
          code: _code + '\n' + themeCss,
          map: null,
        };
      }

      return null;
    },
  };
}
