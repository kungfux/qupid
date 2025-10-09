import type { CardsSection } from '@/configuration/types/sections/cards-section';
import { Card } from '@/ui/components/card';
import { SectionTitle } from '@/ui/components/section-title';

export default function Cards({ id, title, subtitle, cards }: CardsSection) {
  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center justify-center bg-background text-foreground py-4"
    >
      <SectionTitle title={title} subtitle={subtitle} />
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
            <Card {...card} />
          </div>
        ))}
      </div>
    </section>
  );
}
