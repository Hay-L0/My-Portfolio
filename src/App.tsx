/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { TechBootIntro } from './components/TechBootIntro';
import { GlobalGeometricField } from './components/GlobalGeometricField';
import { NavigationRail } from './components/NavigationRail';
import { HeroInstallation } from './components/HeroInstallation';
import { ChapterPortal } from './components/ChapterPortal';
import { ProjectsSection } from './components/ProjectsSection';
import { PracticeSection } from './components/PracticeSection';
import { ChapterCurtain } from './components/ChapterCurtain';
import { ExperienceToolboxSection } from './components/ExperienceToolboxSection';
import { AboutContactSection } from './components/AboutContactSection';

export default function App() {
  const [externalProjectId, setExternalProjectId] = useState<string | null>(null);

  const handleOpenProjectFromSkill = useCallback((projectId: string) => {
    setExternalProjectId(projectId);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const clearExternalProject = useCallback(() => {
    setExternalProjectId(null);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#111111] text-[#F4F1EA]">
      {/* Jarvis-inspired Anime.js HUD Opening Boot Sequence */}
      <TechBootIntro />

      {/* Accessible Skip Link */}
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#D91E18] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to selected projects
      </a>

      {/* Site-Wide Interactive Geometric Glitch Background (Zero React re-renders) */}
      <GlobalGeometricField />

      {/* Fixed 64px Desktop Right Navigation Rail + Compact Mobile Control */}
      <NavigationRail />

      {/* Main Scrollable Editorial Monograph */}
      <main className="relative z-10 w-full">
        <HeroInstallation />
        <ChapterPortal
          variant="blinds"
          chapterNumber="02"
          label="Projects"
          fromLabel="Hero"
          coverWord={['SH', 'IP.']}
          tagline="Ideas turned into shipped systems."
          meta="Coachify · The 5th Avenue · Spring Boot · Portfolio"
        />
        <ProjectsSection
          externalProjectId={externalProjectId}
          onClearExternalProject={clearExternalProject}
        />
        <ChapterPortal
          variant="guillotine"
          chapterNumber="03"
          label="Practice"
          fromLabel="Projects"
          coverWord={['CRA', 'FT.']}
          tagline="Clarity across interface, API, and model."
          meta="Architecture · REST · RAG · Security"
        />
        <PracticeSection />
        <ChapterCurtain />
        <ExperienceToolboxSection onOpenProject={handleOpenProjectFromSkill} />
        <AboutContactSection />
      </main>
    </div>
  );
}
