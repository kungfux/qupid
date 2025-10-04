import {
  CARDS_SECTION_TYPE,
  type CardsSection,
} from './configuration/types/sections/cards-section';
import {
  FAQ_SECTION_TYPE,
  type FaqSection,
} from './configuration/types/sections/faq-section';
import {
  HERO_SECTION_TYPE,
  type HeroSection,
} from './configuration/types/sections/hero-section';
import type { Section } from './configuration/types/sections/section';
import {
  STEPS_SECTION_TYPE,
  type StepsSection,
} from './configuration/types/sections/steps-section';
import Cards from './ui/sections/cards';
import { Faq } from './ui/sections/faq';
import Hero from './ui/sections/hero';
import Steps from './ui/sections/steps';

function Sections({ sections }: Record<string, Section>) {
  return (
    sections &&
    Object.entries(sections).map(([key, section]) => {
      const type = section.type;

      switch (type) {
        case HERO_SECTION_TYPE: {
          const hero = section as HeroSection;
          return (
            <Hero
              id={key}
              key={key}
              title={hero.title}
              subtitle={hero.subtitle}
              image={hero.image}
              primary-button={hero['primary-button']}
              secondary-button={hero['secondary-button']}
            />
          );
        }
        case CARDS_SECTION_TYPE: {
          const cards = section as CardsSection;
          return (
            <Cards
              id={key}
              key={key}
              title={cards.title}
              subtitle={cards.subtitle}
              cards={cards.cards}
            />
          );
        }
        case STEPS_SECTION_TYPE: {
          const steps = section as StepsSection;
          return (
            <Steps
              id={key}
              key={key}
              title={steps.title}
              subtitle={steps.subtitle}
              steps={steps.steps}
            />
          );
        }

        case FAQ_SECTION_TYPE: {
          const faq = section as FaqSection;
          return (
            <Faq
              id={key}
              key={key}
              title={faq.title}
              subtitle={faq.subtitle}
              items={faq.items}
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
