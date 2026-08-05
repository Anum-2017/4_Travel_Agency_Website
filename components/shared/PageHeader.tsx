import Image from "next/image";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative flex min-h-[55vh] items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28",
        className
      )}
    >
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-background" />
      </div>

      <AnimatedSection className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        {eyebrow && (
          <AnimatedItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-sky-100 uppercase backdrop-blur">
              <span className="size-1.5 rounded-full bg-orange-400" />
              {eyebrow}
            </span>
          </AnimatedItem>
        )}
        <AnimatedItem>
          <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </AnimatedItem>
        {description && (
          <AnimatedItem>
            <p className="mx-auto mt-4 max-w-xl text-base text-sky-100/90 sm:text-lg">
              {description}
            </p>
          </AnimatedItem>
        )}
      </AnimatedSection>
    </section>
  );
}
