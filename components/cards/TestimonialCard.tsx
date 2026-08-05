import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { Card } from "@/components/ui/card";

const avatarGradients = [
  "from-sky-500 to-cyan-400",
  "from-orange-500 to-amber-400",
  "from-emerald-500 to-teal-400",
  "from-violet-500 to-purple-400",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <Card className="relative h-full overflow-hidden p-6">
      <Quote className="absolute top-5 right-5 size-10 text-primary/15" />
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-foreground/90">
        “{testimonial.quote}”
      </p>
      <div className="mt-6 flex items-center gap-3 border-t pt-5">
        <div
          className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${avatarGradients[index % avatarGradients.length]}`}
          aria-hidden="true"
        >
          {initials(testimonial.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{testimonial.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {testimonial.location} · {testimonial.trip}
          </p>
        </div>
      </div>
    </Card>
  );
}
