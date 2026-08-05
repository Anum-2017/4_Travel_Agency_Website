import Image from "next/image";
import Link from "next/link";
import { Check, Clock, MapPin, Star, Tag } from "lucide-react";
import type { TravelPackage } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        {pkg.discount ? (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground shadow">
            <Tag className="size-3" /> -{pkg.discount}% Off
          </Badge>
        ) : pkg.featured ? (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground shadow">
            Featured
          </Badge>
        ) : null}
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {pkg.rating}
          <span className="text-xs font-normal text-white/80">
            ({pkg.reviews})
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" />
            {pkg.location}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-medium">
            <Clock className="size-3.5 text-primary" />
            {pkg.duration}
          </span>
        </div>

        <h3 className="font-display text-xl leading-snug font-bold">
          {pkg.title}
        </h3>

        <div className="space-y-2 border-t pt-3">
          {pkg.activities.slice(0, 3).map((a) => (
            <p key={a} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="size-3.5 shrink-0 text-emerald-500" />
              {a}
            </p>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t pt-4">
          <div>
            {pkg.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(pkg.originalPrice)}
              </p>
            )}
            <p className="font-display text-2xl font-bold text-foreground">
              {formatPrice(pkg.price)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                /person
              </span>
            </p>
          </div>
          <Button asChild size="sm">
            <Link href={`/contact?package=${pkg.id}`}>Book Now</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
