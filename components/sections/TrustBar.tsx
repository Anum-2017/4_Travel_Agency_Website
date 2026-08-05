import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const partners = [
  "Forbes Travel Guide",
  "Lonely Planet",
  "Condé Nast",
  "National Geographic",
  "Vogue Travel",
  "Travel+Leisure",
];

export function TrustBar() {
  return (
    <section className="border-b bg-muted/40 py-10">
      <AnimatedSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedItem>
          <p className="text-center text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            As featured in
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {partners.map((partner) => (
              <span
                key={partner}
                className="font-display text-lg font-semibold text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                {partner}
              </span>
            ))}
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
