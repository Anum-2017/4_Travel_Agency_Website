import Image from "next/image";
import { Award, Globe2, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const features = [
  {
    icon: Globe2,
    title: "Local Expert Guides",
    description:
      "Travel with passionate insiders who unlock hidden corners no guidebook ever shows you.",
  },
  {
    icon: HeartHandshake,
    title: "Fully Customizable",
    description:
      "Every itinerary is a blank canvas. We tailor every detail to your pace, budget, and dreams.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Travel Support",
    description:
      "Round-the-clock concierge and emergency support in every destination, wherever you are.",
  },
  {
    icon: Award,
    title: "Best Price Promise",
    description:
      "Unbeatable rates and transparent pricing — no hidden fees, no surprises, ever.",
  },
  {
    icon: Users,
    title: "Small Group Sizes",
    description:
      "Intimate groups of 12 or fewer for richer experiences and genuine connections.",
  },
  {
    icon: Globe2,
    title: "Sustainable Travel",
    description:
      "We partner with eco-conscious lodges and local communities to travel lighter on the planet.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedSection className="relative order-2 lg:order-1">
          <AnimatedItem>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80"
                  alt="Traveler overlooking a tropical coastline"
                  width={1600}
                  height={1200}
                  className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
                />
              </div>
              <div className="glass-strong absolute -bottom-6 -right-4 max-w-[220px] rounded-2xl p-5 sm:-right-6">
                <p className="font-display text-4xl font-bold text-gradient">15+</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Years crafting journeys travelers never forget
                </p>
              </div>
            </div>
          </AnimatedItem>
        </AnimatedSection>

        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title="Travel experiences crafted with obsession"
            description="We're more than a booking platform — we're your personal travel architects."
          />
          <AnimatedSection className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <AnimatedItem key={feature.title} className="h-full">
                <div className="group flex h-full flex-col gap-3 rounded-2xl border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-md transition-transform duration-200 group-hover:scale-110">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
