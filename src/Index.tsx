
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { StorySection } from "@/components/StorySection";
import { WhyNowSection } from "@/components/WhyNowSection";
import { AccommodationsSection } from "@/components/AccommodationsSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { MenuWithTabs } from "@/components/MenuWithTabs";
import { WowSection } from "@/components/WowSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LocationSection } from "@/components/LocationSection";
import { MobileCTABar } from "@/components/MobileCTABar";
import { Footer } from "@/components/Footer";
import { DemoBadge } from "@/components/DemoBadge";

const Index = () => {
    return (
        <main>
            <Navigation />
            <HeroSection />
            <TrustStrip />
            <StorySection />
            <WhyNowSection />
            <AccommodationsSection />
            <AmenitiesSection />
            <MenuWithTabs />
            <WowSection />
            <TestimonialsSection />
            <LocationSection />
            <MobileCTABar />
            <Footer />
            <DemoBadge />
        </main>
    );
};

export default Index;
