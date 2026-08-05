import { Award, BadgeCheck, Globe2, Medal, Trophy } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const awards = [
  {
    icon: Trophy,
    title: "Best Luxury Travel Agency",
    org: "World Travel Awards · 2024",
  },
  {
    icon: Award,
    title: "Sustainable Tour Operator of the Year",
    org: "Global Eco Travel Awards · 2023",
  },
  {
    icon: Medal,
    title: "Customer Excellence",
    org: "Traveler's Choice · 5 years running",
  },
  {
    icon: BadgeCheck,
    title: "Certified Adventure Leader",
    org: "Adventure Travel Trade Assoc. · 2022",
  },
  {
    icon: Globe2,
    title: "50 Best Travel Brands",
    org: "Forbes Travel Guide · 2021",
  },
];

export function AwardsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <AnimatedSection className="rounded-[2rem] border bg-muted/40 p-8 sm:p-12">
        <AnimatedItem>
          <p className="text-center text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            Achievements & Recognition
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {awards.map((award) => (
              <div
                key={award.title}
                className="group flex flex-col items-center gap-3 text-center"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl border bg-card text-primary shadow-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-md">
                  <award.icon className="size-6" />
                </span>
                <p className="text-sm font-semibold text-balance">
                  {award.title}
                </p>
                <p className="text-xs text-muted-foreground">{award.org}</p>
              </div>
            ))}
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
