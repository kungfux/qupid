import type { Card } from '@/configuration/types/sections/cards-section';

import { Image } from './image';
import { Markdown } from './markdown';

export function Card({ props }: { props: Card }) {
  return (
    <div className="flex flex-col gap-6 items-center justify-start text-center rounded-lg">
      {props.icon && (
        <span className="flex items-center justify-center aspect-square rounded-full p-4 bg-primary text-primary-foreground">
          <Image props={{ fa: props.icon }} className="fa-2x" />
        </span>
      )}
      {props.title && <h2 className="text-xl font-bold">{props.title}</h2>}
      {props.description && (
        <Markdown
          content={props.description}
          className="text-muted-foreground"
        />
      )}
    </div>
  );
}
