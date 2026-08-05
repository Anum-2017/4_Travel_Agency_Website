import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { destinations, travelPackages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Plan your dream trip with WanderVista Travels. Request a free quote, chat with our experts, or visit us in person.",
};

interface ContactPageProps {
  searchParams: Promise<{ destination?: string; package?: string }>;
}

function resolveDestination(destination?: string, pkg?: string): string {
  if (destination && destinations.some((d) => d.id === destination)) {
    return destination;
  }
  if (pkg) {
    const travelPkg = travelPackages.find((p) => p.id === pkg);
    if (travelPkg) {
      const match = destinations.find(
        (d) =>
          travelPkg.location.toLowerCase().includes(d.name.toLowerCase()) ||
          travelPkg.title.toLowerCase().includes(d.name.toLowerCase())
      );
      if (match) return match.id;
    }
  }
  return "";
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialDestination = resolveDestination(
    params.destination,
    params.package
  );

  return (
    <>
      <PageHeader
        eyebrow="Contact & Booking"
        title="Let's plan your dream trip"
        description="Tell us where you want to go and our travel experts will craft a personalized itinerary within 24 hours."
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
      />
      <ContactSection initialDestination={initialDestination} />
      <FaqSection />
      <CTABanner />
    </>
  );
}
