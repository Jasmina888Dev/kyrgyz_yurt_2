/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Language, YurtPartId } from './types/yurt';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { YurtExplorer3D } from './components/YurtExplorer3D';
import { ArchitectureCatalog } from './components/ArchitectureCatalog';
import { BuildYurtGame } from './components/BuildYurtGame';
import { VirtualYurtTour } from './components/VirtualYurtTour';
import { CultureSection } from './components/CultureSection';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'explore', 'architecture', 'build', 'tour', 'culture', 'quiz'];

export default function App() {
  const [language, setLanguage] = useState<Language>('ky');
  const [selectedPart, setSelectedPart] = useState<YurtPartId>('tunduk');
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    document.documentElement.lang = language === 'ky' ? 'ky' : 'en';
  }, [language]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInspectIn3D = (partId: YurtPartId) => {
    setSelectedPart(partId);
    scrollToSection('explore');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E5] text-[#172D27]">
      <Navbar
        language={language}
        onChangeLanguage={setLanguage}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          onExploreClick={() => scrollToSection('explore')}
          onHeritageClick={() => scrollToSection('culture')}
        />

        <YurtExplorer3D
          language={language}
          selectedPart={selectedPart}
          onSelectPart={setSelectedPart}
        />

        <ArchitectureCatalog
          language={language}
          selectedPart={selectedPart}
          onInspectIn3D={handleInspectIn3D}
        />

        <BuildYurtGame language={language} />

        <VirtualYurtTour language={language} />

        <CultureSection language={language} />

        <QuizSection language={language} />
      </main>

      <Footer language={language} />
    </div>
  );
}
