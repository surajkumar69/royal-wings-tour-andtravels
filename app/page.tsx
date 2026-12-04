import { HeroSection } from "@/components/HeroSection";
import { MainServicesSection } from "@/components/MainServicesSection";
import { VisaServicesSection } from "@/components/VisaServicesSection";
import { FlightTicketingSection } from "@/components/FlightTicketingSection";
import { TourPackagesSection } from "@/components/TourPackagesSection";
import { DubaiSetupSection } from "@/components/DubaiSetupSection";
import { StudentVisaSection } from "@/components/StudentVisaSection";
import { TrustAndAboutSections } from "@/components/TrustAndAboutSections";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <MainServicesSection />
      <VisaServicesSection />
      <FlightTicketingSection />
      <TourPackagesSection />
      <DubaiSetupSection />
      <StudentVisaSection />
      <TrustAndAboutSections />
      <ContactSection />
    </main>
  );
}
