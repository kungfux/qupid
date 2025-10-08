import type { FaqSection } from '@/configuration/types/sections/faq-section';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/accordion';
import { Markdown } from '../components/markdown';
import { SectionTitle } from '../components/section-title';

export default function Faq(props: FaqSection) {
  return (
    <section id={props.id} className="bg-background text-foreground py-4">
      <SectionTitle title={props.title} subtitle={props.subtitle} />
      <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
        {props.items?.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="cursor-pointer">
              <Markdown content={item.question || ''} />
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
