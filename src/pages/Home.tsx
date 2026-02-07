import { useEffect } from 'react';
import HeroSection from './home/HeroSection';
import WhoWeHelpSection from './home/WhoWeHelpSection';
import WhatWeDoSection from './home/WhatWeDoSection';
import WhyChooseUsSection from './home/WhyChooseUsSection';
import TestimonialsSection from './home/TestimonialsSection';
import ImpactSection from './home/ImpactSection';
import CTABanner from './home/CTABanner';

export default function Home() {
  useEffect(() => {
    document.title = 'Insuralink Services — Bridging the Gap to Coverage That Cares';
  }, []);

  return (
    <>
      <HeroSection />
      <WhoWeHelpSection />
      <WhatWeDoSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ImpactSection />
      <CTABanner />
    </>
  );
}
