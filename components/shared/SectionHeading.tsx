import { cn } from "@/lib/utils";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <AnimatedSection
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <AnimatedItem>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {eyebrow}
          </span>
        </AnimatedItem>
      )}
      <AnimatedItem>
        <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </AnimatedItem>
      {description && (
        <AnimatedItem>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            {description}
          </p>
        </AnimatedItem>
      )}
    </AnimatedSection>
  );
}
