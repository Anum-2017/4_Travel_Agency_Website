import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { travelPackages } from "@/lib/data";
import { PackageCard } from "@/components/cards/PackageCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";

export function FeaturedPackages() {
  const featured = travelPackages.filter((p) => p.featured);

  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Packages"
          title="All-inclusive journeys, zero stress"
          description="Everything is arranged — flights, stays, experiences, and expert guides — so you only have to show up."
        />

        <AnimatedSection className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pkg) => (
            <AnimatedItem key={pkg.id} className="h-full">
              <PackageCard pkg={pkg} />
            </AnimatedItem>
          ))}
        </AnimatedSection>

        <AnimatedSection className="mt-12 flex justify-center">
          <AnimatedItem>
            <Button asChild size="lg" variant="outline" className="group">
              <Link href="/packages">
                Explore All Packages
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
