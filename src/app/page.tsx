import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import MarketPainSection from "@/components/sections/MarketPainSection";
import SolutionSection from "@/components/sections/SolutionSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import UserJourneySection from "@/components/sections/UserJourneySection";
import AppPreviewSection from "@/components/sections/AppPreviewSection";
import ForOwnersSection from "@/components/sections/ForOwnersSection";
import ForProfessionalsSection from "@/components/sections/ForProfessionalsSection";
import MarketplaceSection from "@/components/sections/MarketplaceSection";
import CommunitySection from "@/components/sections/CommunitySection";
import BusinessModelSection from "@/components/sections/BusinessModelSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import PricingSection from "@/components/sections/PricingSection";
import WaitlistSection from "@/components/sections/WaitlistSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/Footer";
import AIChatWidget from "@/components/AIChatWidget";

export default function Home() {
  return (
    <>
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Problem */}
        <ProblemSection />

        {/* 3. Market Pain / Why Now */}
        <MarketPainSection />

        {/* 4. Solution Ecosystem */}
        <SolutionSection />

        {/* 5. Core Features */}
        <FeaturesSection />

        {/* 6. User Journey */}
        <UserJourneySection />

        {/* 7. App Interactive Preview Mockup */}
        <AppPreviewSection />

        {/* 8. For Pet Owners */}
        <ForOwnersSection />

        {/* 9. For Professionals */}
        <ForProfessionalsSection />

        {/* 10. Marketplace Categories */}
        <MarketplaceSection />

        {/* 11. Community Feed Mockup */}
        <CommunitySection />

        {/* 12. Business Revenue Model */}
        <BusinessModelSection />

        {/* 13. Roadmap Timeline */}
        <RoadmapSection />

        {/* 14. Pricing Tiers */}
        <PricingSection />

        {/* 15. Lead Waitlist Form */}
        <WaitlistSection />

        {/* 16. Accordion FAQs */}
        <FAQSection />
      </main>

      {/* Footer Branding Links */}
      <Footer />

      {/* Interactive Floating AI Assistant Chat Demo */}
      <AIChatWidget />
    </>
  );
}
