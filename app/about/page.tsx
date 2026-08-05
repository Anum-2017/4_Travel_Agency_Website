import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CompanyStory } from "@/components/sections/CompanyStory";
import { StatsSection } from "@/components/sections/StatsSection";
import { AwardsStrip } from "@/components/sections/AwardsStrip";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { Newsletter } from "@/components/sections/Newsletter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, mission, and people behind WanderVista Travels — a team of explorers crafting unforgettable journeys since 2010.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About WanderVista"
        title="The story behind the journeys"
        description="From a single backpack and a dream to a team of 60 travel craftspeople across the globe."
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2400&q=80"
      />
      <CompanyStory />
      <StatsSection />
      <AwardsStrip />
      <TimelineSection />
      <TeamSection />
      <CTABanner />
      <Newsletter />
    </>
  );
}
