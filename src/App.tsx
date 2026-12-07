/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessAndCasesSection } from './components/ProcessAndCasesSection';
import { ServicesAndStackSection } from './components/ServicesAndStackSection';
import { SolutionsSection } from './components/SolutionsSection';

export default function App() {
  const [preselectedSolution, setPreselectedSolution] = useState<string>('');

  const handleScheduleFromHero = () => {
    setPreselectedSolution('ERP Implementation');
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0F14]">
      <Navbar onSelectSolution={setPreselectedSolution} />
      <main className="flex-1">
        <HeroSection onScheduleClick={handleScheduleFromHero} />
        <SolutionsSection onSelectSolutionForInquiry={setPreselectedSolution} />
        <ServicesAndStackSection />
        <ProcessAndCasesSection />
        <ContactSection preselectedSolution={preselectedSolution} />
      </main>
      <Footer />
    </div>
  );
}
