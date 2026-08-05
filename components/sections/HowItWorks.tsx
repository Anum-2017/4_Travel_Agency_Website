import { ClipboardList, HeartHandshake, MapPinned, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Tell us your dream",
    description:
      "Share where you want to go, your pace, and your budget through our quick booking form.",
  },
  {
    icon: MapPinned,
    step: "02",
    title: "We craft the journey",
    description:
      "A dedicated travel designer builds a bespoke itinerary within 24 hours — refined with you.",
  },
  {
    icon: HeartHandshake,
    step: "03",
    title: "Travel with confidence",
    description:
      "Everything is confirmed, booked, and 24/7 supported. All you do is pack and go.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Create memories",
    description:
      "Experience the world through our hand-picked hotels, guides, and unforgettable moments.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From daydream to departure in 4 steps"
          description="Planning a trip with WanderVista is effortless — here's how."
        />

        <div className="relative mt-14">
          <div className="absolute top-8 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <AnimatedSection className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <AnimatedItem key={step.step} className="h-full">
                <div className="group relative flex h-full flex-col items-center gap-4 rounded-3xl border bg-card p-7 text-center transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="relative">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                      <step.icon className="size-7" />
                    </span>
                    <span className="font-display absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground ring-4 ring-card">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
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
