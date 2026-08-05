import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { FeaturedDestination } from "@/components/sections/FeaturedDestination";
import { DestinationBrowser } from "@/components/sections/DestinationBrowser";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore hand-picked destinations across beaches, mountains, adventure, luxury and cultural escapes.",
};

interface DestinationsPageProps {
  searchParams: Promise<{ category?: string }>;
}

const validCategories: Category[] = [
  "beaches",
  "mountains",
  "adventure",
  "luxury",
  "cultural",
];

export default async function DestinationsPage({
  searchParams,
}: DestinationsPageProps) {
  const params = await searchParams;
  const initialCategory = validCategories.includes(params.category as Category)
    ? (params.category as Category)
    : "all";

  return (
    <>
      <PageHeader
        eyebrow="Destinations"
        title="Find your next escape"
        description="Filter through 120+ hand-curated destinations across five categories, each scouted by our travel experts."
        image="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2400&q=80"
      />
      <FeaturedDestination />
      <DestinationBrowser initialCategory={initialCategory} />
    </>
  );
}
