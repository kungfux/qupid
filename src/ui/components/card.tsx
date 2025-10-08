import { type Card } from '@/configuration/types/sections/cards-section';

import { Image } from './image';
import { Markdown } from './markdown';

export function Card({ icon, title, description }: Card) {
  return (
    <div className="flex flex-col gap-6 items-center justify-start text-center rounded-lg">
      {icon && (
        <span className="flex items-center justify-center aspect-square rounded-full p-4 bg-primary text-primary-foreground">
          <Image image={{ fa: icon }} className="fa-2x" />
        </span>
      )}
      {title && <Markdown content={title} className="text-xl font-bold" />}
      {description && (
        <Markdown content={description} className="text-muted-foreground" />
      )}
    </div>
  );
}
