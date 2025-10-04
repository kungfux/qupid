import type { FaqSection } from '@/configuration/types/sections/faq-section';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/accordion';
import { Markdown } from '../components/markdown';

export const Faq = ({ id, title, subtitle, items }: FaqSection) => {
  return (
    <section id={id}>
      <Accordion type="single" collapsible>
        {(title || subtitle) && (
          <div className="mb-8 text-center">
            {title && <h2 className="text-3xl font-bold mb-4">{title}</h2>}
            {subtitle && (
              <p className="text-lg text-muted-foreground">{subtitle}</p>
            )}
          </div>
        )}
        {items?.map((item, index) => (
          <>
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="cursor-pointer">
                <Markdown content={item.question || ''}></Markdown>
              </AccordionTrigger>
              <AccordionContent>
                <Markdown
                  content={item.answer || ''}
                  className="py-4"
                ></Markdown>
              </AccordionContent>
            </AccordionItem>
          </>
        ))}
      </Accordion>
    </section>
  );
};
