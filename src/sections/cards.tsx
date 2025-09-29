import { Card } from '@/components/ui/card';
import type { CardProps } from '@/configuration/types/card-props';

export interface CardsSectionProps {
  id: string;
  title?: string;
  description?: string;
  cards?: Array<CardProps>;
}

const Cards: React.FC<CardsSectionProps> = ({
  id,
  title,
  description,
  cards,
}) => {
  cards?.forEach((card) => {
    console.log(card.title);
  });

  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center justify-center my-16"
    >
      <div className="mb-8">
        {title && (
          <h2 className="text-3xl font-bold text-center mb-4">{title}</h2>
        )}
        {description && (
          <p className="text-lg text-muted-foreground text-center">
            {description}
          </p>
        )}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {cards?.map((card, index) => (
          <Card key={index} props={card} />
        ))}
      </div>
    </section>
  );
};

export default Cards;
