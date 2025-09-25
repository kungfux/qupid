import { transformSync } from 'esbuild';

import ConfigurationManager from './configuration/configuration-manager';
import type { HeaderSection } from './configuration/types/header-section';
import type { HeroSection } from './configuration/types/hero-section';
import type { Section } from './configuration/types/section';

function GetContent(): string {
  const configuration = new ConfigurationManager().getConfiguration();

  console.log('🛠️ Configuration:', JSON.stringify(configuration, null, 2));

  // TODO: Update favicon dynamically
  // TODO: Update meta description dynamically

  const jsx = `
import React from 'react';

import '@/app-content.css';

import { ThemeProvider } from '@/components/theme-provider';

import type { HeroSection } from '@/configuration/types/hero-section';
import type { HeaderSection } from '@/configuration/types/header-section';

import Hero from '@/sections/hero';
import Header from '@/sections/header';

function App() {
  document.title = '${configuration?.site.title || 'Qupid'}';

  return (
    <ThemeProvider defaultTheme="dark" storageKey="theme">
      ${
        configuration?.sections &&
        Object.entries(configuration.sections).map(([key, section], index) => {
          const type = (section as Section).type;

          if (type === 'header') {
            const header = section as HeaderSection;
            return `<Header
                      key="${key}"
                      logo="${header.logo}"
                      title="${header.title}"
                      links={${JSON.stringify(header.links || {})}}
                    />`;
          }

          if (type === 'hero') {
            const hero = section as HeroSection;
            return `<Hero
                      id="section${index}"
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
