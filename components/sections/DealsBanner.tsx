import Link from "next/link";
import { BadgePercent, Flame, Zap } from "lucide-react";
import { travelPackages } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

export function DealsBanner() {
  const deals = travelPackages
    .filter((p) => p.discount)
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection>
        <AnimatedItem>
          <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-card to-card p-8 sm:p-10">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-orange-400/15 blur-3xl" />
            <div className="absolute -bottom-20 left-1/3 size-56 rounded-full bg-sky-400/15 blur-3xl" />

            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
                  <Flame className="size-3.5" />
                  Limited-time deals
                </span>
                <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                  Save up to{" "}
                  <span className="text-gradient">18%</span> this season
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Lock in early-bird pricing on our most-loved packages. Spots
                  are limited — book before they&apos;re gone.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {deals.map((pkg) => (
                  <Link
                    key={pkg.id}
                    href={`/contact?package=${pkg.id}`}
                    className="group flex items-center justify-between gap-6 rounded-2xl border bg-card px-5 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold">
                        <Zap className="size-3.5 text-accent" />
                        {pkg.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {pkg.location} · {pkg.duration}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground line-through">
                        {formatPrice(pkg.originalPrice ?? pkg.price)}
                      </p>
                      <p className="font-display text-lg font-bold text-accent">
                        {formatPrice(pkg.price)}
                      </p>
                    </div>
                  </Link>
                ))}
                <Button asChild className="mt-1">
                  <Link href="/contact">
                    <BadgePercent className="size-4" />
                    Claim This Deal
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
