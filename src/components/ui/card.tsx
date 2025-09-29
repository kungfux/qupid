import type { CardProps } from '@/configuration/types/card-props';

import { Image } from './image';

export function Card({ props }: { props: CardProps }) {
  return (
    <div className="group flex flex-col gap-6 items-center justify-center text-center rounded-lg p-6">
      {props.icon && (
        <span className="relative rounded-full p-4 bg-accent-foreground ring-4 group-hover:ring-8 transition-all">
          <Image props={{ fa: props.icon }} className="fa-2x" />
        </span>
      )}
      {props.title && <h2 className="text-xl font-bold">{props.title}</h2>}
      {props.description && (
        <p className="text-muted-foreground">{props.description}</p>
      )}
    </div>
  );
}
