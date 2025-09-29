import { ThemeProvider } from '@/theme-provider';

import './app.css';
import type { Section } from './configuration/types/section';
import {
  CARDS_SECTION_TYPE,
  type CardsSection,
} from './configuration/types/sections/cards-section';
import {
  FOOTER_SECTION_TYPE,
  type FooterSection,
} from './configuration/types/sections/footer-section';
import {
  HEADER_SECTION_TYPE,
  type HeaderSection,
} from './configuration/types/sections/header-section';
import {
  HERO_SECTION_TYPE,
  type HeroSection,
} from './configuration/types/sections/hero-section';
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

          if (type === HEADER_SECTION_TYPE) {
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

          if (type === HERO_SECTION_TYPE) {
            const hero = section as HeroSection;
            return (
              <Hero
                id={('section' + index) as string}
                key={key}
                title={hero.title}
                subtitle={hero.subtitle}
                image={hero.image || ''}
                primary-button={hero['primary-button']}
                secondary-button={hero['secondary-button']}
              />
            );
          }

          if (type === CARDS_SECTION_TYPE) {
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

          if (type === FOOTER_SECTION_TYPE) {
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

          return null;
        })}
    </ThemeProvider>
  );
}

export default App;
