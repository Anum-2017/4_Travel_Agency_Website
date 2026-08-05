import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Star, Users } from "lucide-react";
import { destinations } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const featuredId = "santorini";
const featured =
  destinations.find((d) => d.id === featuredId) ?? destinations[0];

export function FeaturedDestination() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
      <AnimatedSection>
        <AnimatedItem>
          <div className="group relative overflow-hidden rounded-[2.5rem] shadow-2xl">
            <div className="relative aspect-[2/3] sm:aspect-[21/9]">
              <Image
                src={featured.image}
                alt={`${featured.name}, ${featured.country}`}
                fill
                priority
                sizes="100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="absolute inset-0 flex items-center">
              <div className="max-w-xl px-6 sm:px-12">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="bg-accent text-accent-foreground">
                    Destination of the Month
                  </Badge>
                  <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    {featured.rating} · {featured.reviews.toLocaleString()} reviews
                  </span>
                </div>
                <h2 className="font-display mt-5 text-4xl leading-tight font-bold text-white text-balance sm:text-5xl lg:text-6xl">
                  {featured.name}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sky-200">
                  <MapPin className="size-4" /> {featured.country}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                  {featured.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {featured.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-white backdrop-blur"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <div>
                    <p className="text-xs text-sky-200 uppercase">From</p>
                    <p className="font-display text-3xl font-bold text-white">
                      {formatPrice(featured.price)}
                      <span className="text-sm font-normal text-white/70">/person</span>
                    </p>
                  </div>
                  <Button asChild size="lg" className="bg-accent text-accent-foreground shadow-xl hover:bg-accent/90">
                    <Link href={`/contact?destination=${featured.id}`}>
                      Plan This Trip <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="absolute right-6 bottom-6 hidden items-center gap-4 text-white sm:flex">
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
                <CalendarDays className="size-5 text-sky-200" />
                <div>
                  <p className="text-xs text-white/70">Best time to visit</p>
                  <p className="text-sm font-semibold">Apr – Oct</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
                <Users className="size-5 text-sky-200" />
                <div>
                  <p className="text-xs text-white/70">Avg. group</p>
                  <p className="text-sm font-semibold">8 travelers</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
