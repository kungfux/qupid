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
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {cards?.map((card, index) => (
          <Card key={index} props={card} />
        ))}
      </div>
    </section>
  );
};

export default Cards;
