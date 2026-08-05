import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

const milestones = [
  {
    year: "2010",
    title: "The first journey",
    description:
      "Elena Rossi leads her first group of 8 travelers through the Greek islands. The spark is lit.",
  },
  {
    year: "2013",
    title: "Going global",
    description:
      "WanderVista expands to 25 destinations across Asia and Africa with a team of 15 experts.",
  },
  {
    year: "2017",
    title: "10,000 travelers",
    description:
      "We welcome our 10,000th traveler and launch our 24/7 on-trip concierge support.",
  },
  {
    year: "2020",
    title: "Responsible travel pledge",
    description:
      "Launch of our sustainable travel program, carbon-offset trips, and local community partnerships.",
  },
  {
    year: "2023",
    title: "100+ destinations",
    description:
      "Reach 100+ curated destinations and 60+ travel experts across 12 countries.",
  },
  {
    year: "Today",
    title: "Beyond imagination",
    description:
      "25,000+ travelers and counting — still crafting each journey like it's our first.",
  },
];

export function TimelineSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Our Journey"
        title="A timeline of wanderlust"
        description="Fifteen years, one obsession: perfecting the art of travel."
      />

      <div className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

        <AnimatedSection className="flex flex-col gap-12">
          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <AnimatedItem key={m.year}>
                <div
                  className={cn(
                    "relative flex flex-col gap-3 pl-16 sm:w-1/2 sm:pl-0",
                    isLeft ? "sm:pr-14 sm:text-right" : "sm:ml-auto sm:pl-14"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-1 left-6 flex size-4 -translate-x-1/2 items-center justify-center rounded-full bg-accent ring-4 ring-accent/25",
                      "sm:left-auto",
                      isLeft
                        ? "sm:-right-2 sm:translate-x-0"
                        : "sm:-left-2"
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-white" />
                  </span>

                  <span className="inline-flex w-fit rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-display text-sm font-bold tracking-wider text-primary uppercase sm:justify-self-start">
                    {m.year}
                  </span>
                  <div className="rounded-2xl border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                    <h3 className="font-display text-lg font-bold">
                      {m.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {m.description}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
