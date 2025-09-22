import { transformSync } from 'esbuild';

import type { HeroSection } from './configuration/configuration';
import ConfigurationManager from './configuration/configuration-manager';

function GetContent(): string {
  const configuration = new ConfigurationManager().getConfiguration();

  // TODO: Update favicon dynamically
  // TODO: Update meta description dynamically

  const jsx = `
import React from 'react';

import Hero from './sections/Hero';

function App() {
  document.title = '${configuration?.site.title || 'Qupid'}';

  return (
    <>
      ${
        configuration?.sections &&
        Object.entries(configuration.sections).map(([key, section]) => {
          if (key === 'hero') {
            const heroSection = section as HeroSection;
            return `<Hero key='${key}' title='${heroSection.title}' />`;
          }

          return null;
        })
      }
    </>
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
