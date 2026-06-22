/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatWeDo } from './components/WhatWeDo';
import { WhoWeAreLookingFor } from './components/WhoWeAreLookingFor';
import { HowItWorks } from './components/HowItWorks';
import { Manifesto } from './components/Manifesto';
import { Footer } from './components/Footer';
import { ApplicationModal } from './components/ApplicationModal';

export default function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const handleOpenApplyModal = () => {
    setIsApplyModalOpen(true);
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased overflow-x-hidden select-none">
      {/* Premium Floating Header */}
      <Navbar onOpenApply={handleOpenApplyModal} />

      {/* Main Content Sections */}
      <main>
        {/* 1. HERO SECTION */}
        <HeroSection onOpenApply={handleOpenApplyModal} />

        {/* 2. SOBRE A NOVA CLUB */}
        <AboutSection />

        {/* 3. O QUE FAZEMOS */}
        <WhatWeDo />

        {/* 4. QUEM PROCURAMOS */}
        <WhoWeAreLookingFor />

        {/* 5. COMO FUNCIONA */}
        <HowItWorks />

        {/* 6. MANIFESTO */}
        <Manifesto />
      </main>

      {/* 7. CTA FINAL & FOOTER */}
      <Footer onOpenApply={handleOpenApplyModal} />

      {/* Luxury Interactive Application Wizard Modal */}
      <ApplicationModal isOpen={isApplyModalOpen} onClose={handleCloseApplyModal} />
    </div>
  );
}

