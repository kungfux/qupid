import { ThemeProvider } from '@/theme-provider';

import './app.css';
import type { CardsSection } from './configuration/sections/cards.section';
import type { FooterSection } from './configuration/sections/footer.section';
import type { HeaderSection } from './configuration/sections/header.section';
import type { HeroSection } from './configuration/sections/hero.section';
import type { Section } from './configuration/types/section';
import Cards from './ui/sections/cards';
import Footer from './ui/sections/footer';
import Header from './ui/sections/header';
import Hero from './ui/sections/hero';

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

          if (type === 'footer') {
            const footer = section as FooterSection;
            return (
              <Footer
                key={key}
                logo={footer.logo}
                title={footer.title}
                description={footer.description}
                copyright={footer.copyright}
                links={footer.links}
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

          if (type === 'cards') {
            const cards = section as CardsSection;
            return (
              <Cards
                id={('section' + index) as string}
                key={key}
                title={cards.title}
                description={cards.description}
                cards={cards.cards}
              />
            );
          }

          return null;
        })}
    </ThemeProvider>
  );
}

export default App;
