import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { mockFaqItems } from "@/lib/data";

export const metadata = {
  title: 'FAQ - Academia',
  description: 'Find answers to frequently asked questions about Academia courses, registration, and more.',
};

export default function FaqPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">
          Frequently Asked Questions
        </h1>
        <p className="text-lg md:text-xl text-foreground/80">
          Have questions? We've got answers. If you don't find what you're looking for, feel free to contact us.
        </p>
      </section>
      <FaqAccordion items={mockFaqItems} />
    </div>
  );
}
