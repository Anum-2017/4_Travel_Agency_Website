import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Globe2, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const values = [
  {
    icon: HeartHandshake,
    title: "Personal Above All",
    description:
      "No two trips are alike. We design around your pace, taste, and travel style — never a template.",
  },
  {
    icon: Globe2,
    title: "Truly Local",
    description:
      "We work with local guides, family-run stays, and community experiences most travelers never see.",
  },
  {
    icon: ShieldCheck,
    title: "Radical Transparency",
    description:
      "Honest pricing, no hidden fees, and 24/7 on-trip support — because trust is our currency.",
  },
  {
    icon: Leaf,
    title: "Travel That Gives Back",
    description:
      "Every journey supports local communities and low-impact practices that protect destinations.",
  },
];

export function CompanyStory() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Born from a love of the open road"
              description="In 2010, our founder Elena packed a single bag and set off to see the world — and never really stopped. Today, WanderVista turns that same spirit of discovery into seamless, luxurious journeys for thousands of travelers."
            />
            <AnimatedSection className="mt-8">
              <AnimatedItem>
                <p className="text-base leading-relaxed text-muted-foreground">
                  We believe travel should feel effortless and feel like home
                  anywhere on Earth. That&apos;s why every WanderVista journey
                  is designed by people who have actually been there —
                  hand-walking routes, vetting every hotel, and testing every
                  experience before you do.
                </p>
              </AnimatedItem>
              <AnimatedItem className="mt-6">
                <div className="flex flex-wrap items-center gap-5">
                  <Button asChild size="lg">
                    <Link href="/contact">
                      Plan Your Journey
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {["from-rose-400 to-orange-400", "from-sky-400 to-cyan-400", "from-emerald-400 to-teal-400"].map((g, i) => (
                        <span key={i} className={`flex size-8 items-center justify-center rounded-full border-2 border-card bg-gradient-to-br text-[10px] font-bold text-white ${g}`}>
                          {["E", "M", "T"][i]}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Led by a team of <span className="font-semibold text-foreground">60+</span> travel experts
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <AnimatedItem>
              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80"
                    alt="Traveller paddling a canoe across a mountain lake at sunset"
                    width={1600}
                    height={1200}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="glass-strong absolute -bottom-6 -left-4 flex max-w-[220px] items-center gap-3 rounded-2xl p-4 sm:-left-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white">
                    <Compass className="size-5" />
                  </span>
                  <p className="text-sm font-medium">
                    Est. 2010 ·{" "}
                    <span className="text-muted-foreground">0 regrets</span>
                  </p>
                </div>
              </div>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Values that shape every journey"
            description="Four principles guide every itinerary we craft."
          />
          <AnimatedSection className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <AnimatedItem key={value.title} className="h-full">
                <div className="group flex h-full flex-col gap-4 rounded-3xl border bg-card p-7 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                    <value.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Founder quote */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-900 dark:from-sky-950 dark:via-slate-900 dark:to-cyan-950" />
        <div className="absolute top-0 right-1/4 size-64 rounded-full bg-orange-400/20 blur-3xl" />
        <AnimatedSection className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <AnimatedItem>
            <span className="font-display text-6xl text-sky-300/40">“</span>
            <blockquote className="font-display -mt-6 text-2xl leading-snug font-medium text-white text-balance sm:text-3xl">
              We don&apos;t sell trips. We craft moments that stay with people
              for a lifetime — and that starts with listening to what they
              truly dream of.
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg font-bold text-slate-900">
                ER
              </span>
              <div className="text-left">
                <p className="font-semibold text-white">Elena Rossi</p>
                <p className="text-sm text-sky-200">
                  Founder & CEO, WanderVista Travels
                </p>
              </div>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </section>
    </>
  );
}
