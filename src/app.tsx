import { ThemeProvider } from '@/components/theme-provider';

import './app.css';
import type { HeaderSection } from './configuration/types/header-section';
import type { HeroSection } from './configuration/types/hero-section';
import type { Section } from './configuration/types/section';
import Header from './sections/header';
import Hero from './sections/hero';

// @ts-expect-error injected at build time
const configuration = __APP_CONFIG__;

function App() {
  document.title = configuration?.site.title;

  return (
    <ThemeProvider defaultTheme="dark" storageKey="theme">
      {configuration?.sections &&
        Object.entries(configuration.sections).map(([key, section], index) => {
          const type = (section as Section).type;

          if (type === 'header') {
            const header = section as HeaderSection;
            return (
              <Header
                key={key}
                logo={header.logo}
                title={header.title}
                links={header.links}
              />
            );
          }

          if (type === 'hero') {
            const hero = section as HeroSection;
            return (
              <Hero
                id={('section' + index) as string}
                key={key}
                title={hero.title}
                subtitle={hero.subtitle}
                image={hero.image || ''}
                primaryButton={hero['primary-button']}
                secondaryButton={hero['secondary-button']}
              />
            );
          }

          return null;
        })}
    </ThemeProvider>
  );
}

export default App;
