import React from 'react';
import { Page } from '../types';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { IndustrySolutionsSection } from '../components/landing/IndustrySolutionsSection';
import { ProductShowcase } from '../components/landing/ProductShowcase';
import { TrustValueSection } from '../components/landing/TrustValueSection';
import { FlowAISection } from '../components/landing/FlowAISection';
import { PricingSection } from '../components/landing/PricingSection';
import { FinalCTASection } from '../components/landing/FinalCTASection';
import { FooterSection } from '../components/landing/FooterSection';

interface LandingPageProps {
  setPage: (p: Page) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setPage }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08080D] text-[#F8FAFC] font-sans overflow-x-hidden selection:bg-[#8B5CF6]/30 selection:text-white">
      {/* 1. Navigation Bar */}
      <LandingNavbar setPage={setPage} />

      {/* 2. Hero Section – 3D Floating Business Ecosystem */}
      <HeroSection
        setPage={setPage}
        onExploreClick={() => scrollToSection('platform')}
      />

      {/* 3. Multi-Industry Solutions (IT Companies, Digital Agencies, Education) */}
      <IndustrySolutionsSection />

      {/* 4. Interactive Product Showcase */}
      <div id="platform">
        <ProductShowcase setPage={setPage} />
      </div>

      {/* 5. Trust & Business Value */}
      <TrustValueSection />

      {/* 6. FlowAI Assistant */}
      <div id="resources">
        <FlowAISection />
      </div>

      {/* 7. Configurable Pricing */}
      <PricingSection setPage={setPage} />

      {/* 8. Final CTA */}
      <FinalCTASection setPage={setPage} />

      {/* 9. Footer */}
      <FooterSection setPage={setPage} />
    </div>
  );
};
