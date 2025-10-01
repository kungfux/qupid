import type { StepsSection } from '@/configuration/types/sections/steps-section';
import { cn } from '@/lib/utils';

import { Markdown } from '../components/markdown';

const Steps = ({ id, title, subtitle, steps }: StepsSection) => {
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
      <div className="flex flex-col md:flex-row gap-8">
        {steps?.map((step, index) => (
          <div
            key={index}
            className={cn(
              'flex flex-col items-center text-center',
              index > 0 &&
                'md:relative md:before:content-[""] md:before:absolute md:before:top-8 md:before:-left-1/2 md:before:w-full md:before:h-0.5 md:before:bg-primary md:before:z-[-1]',
              index < steps.length - 1 &&
                'md:relative md:after:content-[""] md:after:absolute md:after:top-8 md:after:left-1/2 md:after:w-full md:after:h-0.5 md:after:bg-primary md:after:z-[-1]'
            )}
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
              <span className="text-xl font-bold">{index + 1}</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            {step.description && (
              <Markdown
                content={step.description}
                className="text-muted-foreground"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Steps;
