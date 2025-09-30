import type { CardProps } from '@/configuration/types/card-props';

import { Image } from './image';

export function Card({ props }: { props: CardProps }) {
  return (
    <div className="flex flex-col gap-6 items-center justify-start text-center rounded-lg">
      {props.icon && (
        <span className="flex items-center justify-center aspect-square rounded-full p-4 bg-accent-foreground">
          <Image props={{ fa: props.icon }} className="fa-2x text-background" />
        </span>
      )}
      {props.title && <h2 className="text-xl font-bold">{props.title}</h2>}
      {props.description && (
        <p className="text-muted-foreground">{props.description}</p>
      )}
    </div>
  );
}
