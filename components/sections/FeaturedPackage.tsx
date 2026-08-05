import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, Star, Users } from "lucide-react";
import { travelPackages } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const spotlight = travelPackages.find((p) => p.id === "serengeti-safari") ?? travelPackages[0];

const includes = [
  "5★ luxury safari camp",
  "All game drives & park fees",
  "Daily breakfast & dinner",
  "Private 4×4 with expert guide",
  "Airport transfers",
  "Hot-air balloon safari",
];

export function FeaturedPackage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        <AnimatedItem>
          <div className="grid overflow-hidden rounded-[2rem] border bg-card shadow-xl lg:grid-cols-2">
            <div className="relative min-h-[320px] lg:min-h-full">
              <Image
                src={spotlight.image}
                alt={spotlight.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-card" />
              <Badge className="absolute top-5 left-5 bg-accent text-accent-foreground shadow-lg">
                Trip of the Year
              </Badge>
              <div className="absolute right-5 bottom-5 left-5 flex items-center gap-4 text-white lg:left-auto">
                <div className="flex items-center gap-2 rounded-2xl bg-black/45 px-4 py-2.5 backdrop-blur">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{spotlight.rating}</span>
                  <span className="text-sm text-white/70">({spotlight.reviews})</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-black/45 px-4 py-2.5 backdrop-blur">
                  <Users className="size-4 text-sky-300" />
                  <span className="text-sm font-medium">Max 10 travelers</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-7 sm:p-10">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  {spotlight.location}
                  <span className="flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-medium">
                    <Clock className="size-3.5 text-primary" />
                    {spotlight.duration}
                  </span>
                </div>
                <h2 className="font-display mt-3 text-3xl leading-tight font-bold text-balance sm:text-4xl">
                  {spotlight.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Witness the Great Migration across the endless savanna with
                  luxury accommodations and expert-led adventures at every
                  horizon.
                </p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {includes.map((inc) => (
                  <p key={inc} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 shrink-0 text-emerald-500" />
                    {inc}
                  </p>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    From
                  </p>
                  <p className="font-display text-4xl font-bold">
                    {formatPrice(spotlight.price)}
                    <span className="ml-1 text-base font-normal text-muted-foreground">
                      /person
                    </span>
                  </p>
                </div>
                <Button asChild size="xl" className="bg-accent text-accent-foreground shadow-xl hover:bg-accent/90">
                  <Link href={`/contact?package=${spotlight.id}`}>
                    Reserve Your Spot
                    <ArrowRight className="size-4" />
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
