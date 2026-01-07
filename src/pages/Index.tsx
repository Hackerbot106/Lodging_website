import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { UrgencyBanner } from "@/components/UrgencyBanner";
import { StorySection } from "@/components/StorySection";
import { WhyNowSection } from "@/components/WhyNowSection";
import { AccommodationsSection } from "@/components/AccommodationsSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { MenuSection } from "@/components/MenuSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LocationSection } from "@/components/LocationSection";
import { MobileCTABar } from "@/components/MobileCTABar";
import { Footer } from "@/components/Footer";
import { DemoBadge } from "@/components/DemoBadge";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrustStrip />
      <UrgencyBanner />
      <StorySection />
      <WhyNowSection />
      <AccommodationsSection />
      <AmenitiesSection />
      <MenuSection />
      <TestimonialsSection />
      <LocationSection />
      <Footer />
      <MobileCTABar />
      <DemoBadge />
    </main>
  );
};

export default Index;
