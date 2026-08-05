import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { PopularDestinations } from "@/components/sections/PopularDestinations";
import { FeaturedPackages } from "@/components/sections/FeaturedPackages";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StatsSection } from "@/components/sections/StatsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";
import { Newsletter } from "@/components/sections/Newsletter";
import { PageTransition } from "@/components/shared/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <TrustBar />
      <CategoryShowcase />
      <PopularDestinations />
      <FeaturedPackages />
      <HowItWorks />
      <StatsSection />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
      <Newsletter />
    </PageTransition>
  );
}
