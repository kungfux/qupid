import { transformSync } from 'esbuild';

import ConfigurationManager from './configuration/configuration-manager';
import type { HeroSection } from './configuration/types/hero-section';

function GetContent(): string {
  const configuration = new ConfigurationManager().getConfiguration();

  console.log('🛠️ Configuration:', JSON.stringify(configuration, null, 2));

  // TODO: Update favicon dynamically
  // TODO: Update meta description dynamically

  const jsx = `
import React from 'react';

import '@/app-content.css';
import { ThemeProvider } from '@/components/theme-provider';
import Hero from '@/sections/hero';

function App() {
  document.title = '${configuration?.site.title || 'Qupid'}';

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      ${
        configuration?.sections &&
        Object.entries(configuration.sections).map(([key, section]) => {
          if (key === 'hero') {
            const hero = section as HeroSection;
            return `<Hero
                      key="${key}"
                      title="${hero.title}"
                      subtitle="${hero.subtitle}"
                      image="${hero.image || ''}"
                      primaryButton={${JSON.stringify(hero['primary-button'])}}
                      secondaryButton={${JSON.stringify(hero['secondary-button'])}}
            />`;
          }

          return null;
        })
      }
    </ThemeProvider>
  );
}

export default App;
`;

  const { code } = transformSync(jsx, {
    loader: 'tsx',
    jsx: 'transform',
    format: 'esm',
  });

  return code;
}

export default GetContent;
