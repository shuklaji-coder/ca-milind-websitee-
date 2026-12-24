import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { HeroSection } from '../components/home/HeroSection';
import { PracticeRibbon } from '../components/home/PracticeRibbon';
import { AboutPinnedSection } from '../components/home/AboutPinnedSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { ApproachSection } from '../components/home/ApproachSection';
import { InsightsPreviewSection } from '../components/home/InsightsPreviewSection';
import { ContactCinematicSection } from '../components/home/ContactCinematicSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Chartered Accountants — CA. Milind G. Gothal"
        description="GOTHAL & CO. is a Chartered Accountancy practice led by CA. Milind G. Gothal in Borivali East, Mumbai. Precision. Integrity. Financial Clarity."
        path="/"
      />
      <HeroSection />
      <PracticeRibbon />
      <AboutPinnedSection />
      <ServicesSection />
      <ApproachSection />
      <InsightsPreviewSection />
      <ContactCinematicSection />
    </>
  );
};
