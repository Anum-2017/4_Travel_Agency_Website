import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/lib/data";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";

export function PopularDestinations() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Popular Destinations"
          title="Handpicked escapes for every traveler"
          description="From sun-drenched coastlines to snow-capped peaks, our most-loved journeys curated by destination experts."
        />
        <AnimatedSection className="shrink-0">
          <AnimatedItem>
            <Button asChild variant="outline" className="group">
              <Link href="/destinations">
                View All Destinations
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </AnimatedItem>
        </AnimatedSection>
      </div>

      <AnimatedSection className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.slice(0, 6).map((destination, i) => (
          <AnimatedItem key={destination.id} className="h-full">
            <DestinationCard destination={destination} index={i} />
          </AnimatedItem>
        ))}
      </AnimatedSection>
    </section>
  );
}
