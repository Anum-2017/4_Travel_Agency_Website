import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

export function CTABanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <AnimatedSection>
        <AnimatedItem>
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=80"
                alt="Paris cityscape at golden hour"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-sky-950/85 via-sky-900/70 to-orange-950/60" />
            </div>

            <div className="relative z-10 grid gap-8 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-[1.2fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-sky-100 uppercase backdrop-blur">
                  <PhoneCall className="size-3.5" />
                  Limited availability
                </span>
                <h2 className="font-display mt-4 max-w-xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                  Your dream trip is one conversation away
                </h2>
                <p className="mt-3 max-w-xl text-sky-100/90">
                  Speak with a destination expert today and get a personalized
                  itinerary — free, no obligation, within 24 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild size="xl" className="bg-accent text-accent-foreground shadow-xl shadow-black/30 hover:bg-accent/90">
                  <Link href="/contact">
                    Book Your Trip
                    <ArrowRight />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                >
                  <Link href="/packages">
                    <PhoneCall />
                    +92 300 123 4567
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
