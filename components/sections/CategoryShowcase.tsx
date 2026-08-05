import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mountain, Palmtree, Tent, Trophy, Landmark } from "lucide-react";
import type { Category } from "@/lib/types";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

const showcase = [
  {
    id: "beaches",
    category: "beaches" as Category,
    title: "Beaches",
    tagline: "Sun-drenched coastlines",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    icon: Palmtree,
    span: "md:col-span-2",
    stat: "38 tropical escapes",
  },
  {
    id: "mountains",
    category: "mountains" as Category,
    title: "Mountains",
    tagline: "Peaks & alpine valleys",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
    icon: Mountain,
    span: "",
    stat: "26 mountain journeys",
  },
  {
    id: "adventure",
    category: "adventure" as Category,
    title: "Adventure",
    tagline: "Thrills beyond the trail",
    image:
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=1600&q=80",
    icon: Tent,
    span: "",
    stat: "19 adrenaline trips",
  },
  {
    id: "luxury",
    category: "luxury" as Category,
    title: "Luxury",
    tagline: "Private villas & beyond",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
    icon: Trophy,
    span: "md:col-span-2",
    stat: "24 five-star retreats",
  },
  {
    id: "cultural",
    category: "cultural" as Category,
    title: "Cultural",
    tagline: "Temples, cities & heritage",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    icon: Landmark,
    span: "md:col-span-3",
    stat: "21 heritage routes",
  },
];

export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Travel by Mood"
          title="Five ways to see the world"
          description="Whether you chase sunsets, summits, or stories — find your style of journey."
        />
      </div>

      <AnimatedSection className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {showcase.map((item) => (
          <AnimatedItem key={item.id} className={cn("h-full", item.span)}>
            <Link
              href={`/destinations?category=${item.category}`}
              className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-2xl md:h-72"
            >
              <Image
                src={item.image}
                alt={`${item.title} travel category`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10 transition-opacity duration-300 group-hover:from-black/80" />

              <span className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                <item.icon className="size-5" />
              </span>

              <div className="relative z-10">
                <p className="text-xs font-medium tracking-widest text-sky-200 uppercase">
                  {item.stat}
                </p>
                <h3 className="font-display mt-1 flex items-center gap-2 text-2xl font-bold text-white">
                  {item.title}
                  <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-0.5 text-sm text-white/80">{item.tagline}</p>
              </div>
            </Link>
          </AnimatedItem>
        ))}
      </AnimatedSection>
    </section>
  );
}
