import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, MapPin, Star, Users } from "lucide-react";
import type { Destination } from "@/lib/types";
import { categoryLabels } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-end justify-center bg-sky-950/50 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
          <Button asChild size="sm" className="mb-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Link href={`/contact?destination=${destination.id}`}>
              Book This Escape
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <Badge className="absolute top-3 left-3 bg-white/90 text-slate-900 backdrop-blur">
          {categoryLabels[destination.category]}
        </Badge>
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {destination.rating}
        </div>

        <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between">
          <div>
            <p className="flex items-center gap-1 text-xs font-medium tracking-wide text-sky-200 uppercase">
              <MapPin className="size-3" />
              {destination.country}
            </p>
            <h3 className="font-display text-2xl font-bold text-white drop-shadow">
              {destination.name}
            </h3>
          </div>
          <div className="flex items-center gap-1 text-xs text-white/80">
            <Camera className="size-3.5" />
            <span>{destination.reviews.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {destination.description}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {destination.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-colors group-hover:border-primary/30"
            >
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between border-t pt-4">
          <div>
            <p className="text-xs text-muted-foreground">
              Starting from
              <span className="flex items-center gap-1 text-xs text-muted-foreground/70">
                <Users className="size-3" /> per person
              </span>
            </p>
            <p className="font-display text-xl font-bold text-foreground">
              {formatPrice(destination.price)}
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="group/btn">
            <Link href={`/contact?destination=${destination.id}`}>
              Details
              <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
