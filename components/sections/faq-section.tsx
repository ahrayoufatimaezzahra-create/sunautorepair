import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FaqSchema } from "@/components/schema-org";
import type { Faq } from "@/lib/data/faq";

export function FaqSection({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Answers to the questions we hear most often. Don't see yours? Give us a call.",
}: {
  faqs: Faq[];
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section bg-white" aria-labelledby="faq-heading">
      <FaqSchema faqs={faqs} />
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">FAQ</p>
          <h2 id="faq-heading" className="mt-2 text-3xl sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-secondary-600">{subtitle}</p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
