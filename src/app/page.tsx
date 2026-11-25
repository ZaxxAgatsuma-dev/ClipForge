import { ViceBackdrop } from "@/components/shared/ViceBackdrop";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { AiDetectionSection } from "@/components/landing/AiDetectionSection";
import { ClipShowcaseSection } from "@/components/landing/ClipShowcaseSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { LaunchCrewSection } from "@/components/landing/LaunchCrewSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <ViceBackdrop />
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <HowItWorksSection />
        <AiDetectionSection />
        <ClipShowcaseSection />
        <FeaturesSection />
        <PricingSection />
        <LaunchCrewSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
