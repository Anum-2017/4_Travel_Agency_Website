import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const faqs = [
  {
    q: "How does the booking process work?",
    a: "Fill out our quick quote form, and a dedicated travel designer will reach out within 24 hours. We'll refine a bespoke itinerary together, send a transparent price breakdown, and handle all confirmations — flights, stays, activities, and transfers — before you pay anything.",
  },
  {
    q: "Can you customize an existing package?",
    a: "Absolutely. Every package is a starting point, not a fixed plan. Swap hotels, add days, change activities, or go fully bespoke — your travel designer will tailor everything to your pace, budget, and preferences.",
  },
  {
    q: "What's included in the package price?",
    a: "Our all-inclusive packages include accommodation, listed activities, transfers, park fees, and a dedicated trip manager. Flights are quoted separately and can be added at cost. There are never hidden fees — what you see is what you pay.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Plans change — we get it. Most packages allow free cancellation up to 30 days before departure, with flexible rebooking options after that. You'll receive the full policy for your specific trip before any payment is due.",
  },
  {
    q: "Do you arrange travel insurance?",
    a: "Yes. We partner with leading insurers to offer comprehensive travel protection covering medical emergencies, trip cancellation, and lost baggage. We recommend adding it to every journey.",
  },
  {
    q: "Is WanderVista safe to book with?",
    a: "We're a fully licensed and bonded travel agency with 15+ years of experience and 25,000+ happy travelers. We hold multiple industry certifications and offer 24/7 on-trip support in every destination.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you need to know before you book with WanderVista."
        />

        <AnimatedSection className="mt-10">
          <AnimatedItem>
            <div className="rounded-3xl border bg-card px-6 shadow-sm sm:px-8">
              <Accordion type="single" collapsible defaultValue="faq-0">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
