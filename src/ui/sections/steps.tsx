import type { StepsSection } from '@/configuration/types/sections/steps-section';
import { cn } from '@/lib/utils';
import { Markdown } from '@/ui/components/markdown';
import { SectionTitle } from '@/ui/components/section-title';

export default function Steps({ id, title, subtitle, steps }: StepsSection) {
  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center justify-center bg-background text-foreground py-4"
    >
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="flex flex-col max-w-full overflow-hidden md:flex-row gap-8">
        {steps?.map((step, index) => (
          <div
            key={index}
            className={cn(
              'flex flex-col items-center text-center z-0',
              index > 0 &&
                'md:relative md:before:content-[""] md:before:absolute md:before:top-8 md:before:-left-1/2 md:before:w-full md:before:h-0.5 md:before:bg-primary md:before:z-[-1]',
              index < steps.length - 1 &&
                'md:relative md:after:content-[""] md:after:absolute md:after:top-8 md:after:left-1/2 md:after:w-full md:after:h-0.5 md:after:bg-primary md:after:z-[-1]'
            )}
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
              <span className="text-xl font-bold">{index + 1}</span>
            </div>
            <Markdown
              content={step.title}
              className="text-xl font-semibold mb-2"
            />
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
}
