import type { CardsSection } from '@/configuration/types/sections/cards-section';
import { Card } from '@/ui/components/card';

import { Markdown } from '../components/markdown';

const Cards = ({ id, title, subtitle, cards }: CardsSection) => {
  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center justify-center"
    >
      {(title || subtitle) && (
        <div className="mb-8">
          {title && (
            <h2 className="text-3xl font-bold text-center mb-4">{title}</h2>
          )}
          {subtitle && (
            <Markdown
              content={subtitle}
              className="text-lg text-muted-foreground text-center"
            />
          )}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
        {cards?.map((card, index) => (
          <div
            key={index}
            className={`justify-self-center ${
              index === cards.length - 1 && index % 3 === 0
                ? 'lg:[grid-column:2]'
                : ''
            }`}
          >
            <Card props={card} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;
