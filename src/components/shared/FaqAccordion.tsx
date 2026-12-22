import { faqs } from "@/data/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

type FaqAccordionProps = {
  className?: string;
};

export const FaqAccordion = ({ className = "" }: FaqAccordionProps) => {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="faq-1"
      className={`flex flex-col gap-3 ${className}`}
    >
      {faqs.map((faq, index) => (
        <Reveal key={faq.id} delay={index * 0.07}>
          <AccordionItem
            value={`faq-${faq.id}`}
            className="rounded-2xl border border-ink/10 bg-white transition-colors duration-200 last:border-b data-[state=open]:border-gold-dark"
          >
            <AccordionTrigger className="px-6.5 py-5.5 font-heading text-[22px] font-semibold text-ink hover:text-gold-dark hover:no-underline active:text-gold-dark [&>svg]:text-gold-dark">
              {faq.question}
            </AccordionTrigger>

            <AccordionContent className="px-6.5 pb-6 text-[15.5px] text-ink-soft">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        </Reveal>
      ))}
    </Accordion>
  );
};
