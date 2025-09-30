import type { Section } from './configuration/types/section';
import {
  CARDS_SECTION_TYPE,
  type CardsSection,
} from './configuration/types/sections/cards-section';
import {
  HERO_SECTION_TYPE,
  type HeroSection,
} from './configuration/types/sections/hero-section';
import Cards from './ui/sections/cards';
import Hero from './ui/sections/hero';

function Sections({ sections }: Record<string, Section>) {
  return (
    sections &&
    Object.entries(sections).map(([key, section], index) => {
      const type = section.type;

      switch (type) {
        case HERO_SECTION_TYPE: {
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
        case CARDS_SECTION_TYPE: {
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
        default:
          return null;
      }
    })
  );
}

export default Sections;
