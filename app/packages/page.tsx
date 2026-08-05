import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { DealsBanner } from "@/components/sections/DealsBanner";
import { FeaturedPackage } from "@/components/sections/FeaturedPackage";
import { PackageBrowser } from "@/components/sections/PackageBrowser";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Tour Packages",
  description:
    "All-inclusive tour packages with flights, stays, activities and expert guides — priced per person with transparent rates.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tour Packages"
        title="All-inclusive journeys, priced simply"
        description="Every package includes accommodation, activities, transfers, and a dedicated trip manager — one price, zero surprises."
        image="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2400&q=80"
      />
      <DealsBanner />
      <FeaturedPackage />
      <PackageBrowser />
      <CTABanner />
    </>
  );
}
