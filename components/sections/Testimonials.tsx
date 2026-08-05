import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedItem } from "@/components/shared/AnimatedSection";

export function Testimonials() {
  const featured = testimonials[0];

  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Traveler Stories"
          title="Loved by explorers worldwide"
          description="Real stories from travelers who trusted WanderVista with their most precious journeys."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Featured quote card */}
          <AnimatedItem className="lg:row-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-sky-700 via-sky-600 to-cyan-500 p-8 text-white shadow-xl">
              <div className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10 blur-2xl" />
              <Quote className="size-14 text-white/25" />
              <div>
                <p className="font-display text-2xl leading-snug font-medium text-balance sm:text-3xl">
                  “{featured.quote}”
                </p>
                <div className="mt-8 flex items-center gap-4 border-t border-white/20 pt-6">
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-base font-bold text-slate-900">
                    SM
                  </span>
                  <div>
                    <p className="font-semibold">{featured.name}</p>
                    <p className="text-sm text-sky-100">
                      {featured.location} · {featured.trip}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-300 text-amber-300" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedItem>

          {/* Gallery strip */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {[
              "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
            ].map((img, i) => (
              <AnimatedItem key={i}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={img}
                    alt="Traveler moment from a WanderVista journey"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </AnimatedItem>
            ))}
          </div>

          {testimonials.slice(1).map((t, i) => (
            <AnimatedItem key={t.id}>
              <TestimonialCard testimonial={t} index={i + 1} />
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}
