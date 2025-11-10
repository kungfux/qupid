import type { FaqSection } from '@/configuration/types/sections/faq-section';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/ui/components/accordion';
import { Markdown } from '@/ui/components/markdown';
import { Section } from '@/ui/components/section';

export default function Faq({ id, title, subtitle, items }: FaqSection) {
  return (
    <Section id={id} title={title} subtitle={subtitle}>
      <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
        {items?.map((item, index) => (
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
    </Section>
  );
}
