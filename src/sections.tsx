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
import {
  TERMINAL_SECTION_TYPE,
  type TerminalSection,
} from './configuration/types/sections/terminal-section';
import {
  VIDEO_SECTION_TYPE,
  type VideoSection,
} from './configuration/types/sections/video-section';
import Cards from './ui/sections/cards';
import Faq from './ui/sections/faq';
import Hero from './ui/sections/hero';
import Steps from './ui/sections/steps';
import Terminal from './ui/sections/terminal';
import Video from './ui/sections/video';

export default function Sections({ sections }: Record<string, Section>) {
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
              primary_button={hero.primary_button}
              secondary_button={hero.secondary_button}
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

        case TERMINAL_SECTION_TYPE: {
          const terminal = section as TerminalSection;
          return (
            <Terminal
              id={key}
              key={key}
              title={terminal.title}
              subtitle={terminal.subtitle}
              window={terminal.window}
            />
          );
        }

        case VIDEO_SECTION_TYPE: {
          const video = section as VideoSection;
          return (
            <Video
              id={key}
              key={key}
              title={video.title}
              subtitle={video.subtitle}
              video={video.video}
            />
          );
        }

        default:
          return null;
      }
    })
  );
}
