import { BookingFlow } from "@/components/public/BookingFlow";
import { HeroSection } from "@/components/public/HeroSection";
import { Navbar } from "@/components/public/Navbar";
import { ServicesSection } from "@/components/public/ServicesSection";
import {
  BenefitsSection,
  BusinessDemoSection,
  BusinessValueSection,
  DeveloperPromoSection,
  FaqSection,
  Footer,
  HowItWorksSection,
} from "@/components/public/PublicSections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <BusinessDemoSection />
      <ServicesSection />
      <BookingFlow />
      <BenefitsSection />
      <HowItWorksSection />
      <BusinessValueSection />
      <FaqSection />
      <DeveloperPromoSection />
      <Footer />
    </main>
  );
}
