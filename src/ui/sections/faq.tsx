import type { FaqSection } from '@/configuration/types/sections/faq-section';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/accordion';
import { Markdown } from '../components/markdown';
import { SectionTitle } from '../components/section-title';

export default function Faq({ id, title, subtitle, items }: FaqSection) {
  return (
    <section id={id}>
      <SectionTitle title={title} subtitle={subtitle} />
      <Accordion type="single" collapsible>
        {items?.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="cursor-pointer">
              <Markdown content={item.question || ''}></Markdown>
            </AccordionTrigger>
            <AccordionContent>
              <Markdown content={item.answer || ''} className="py-4" />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
