import type { FAQItem } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqAccordionProps {
  items: FAQItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  if (!items || items.length === 0) {
    return <p>No frequently asked questions available at the moment.</p>;
  }

  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item) => (
        <AccordionItem value={item.id} key={item.id} className="border-b border-border/60">
          <AccordionTrigger className="text-left hover:no-underline text-base md:text-lg font-medium py-4 text-foreground hover:text-accent">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm md:text-base text-foreground/80 pb-4">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
