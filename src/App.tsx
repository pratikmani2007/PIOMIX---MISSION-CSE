import { useCallback, useState } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { GlobalSearch } from './components/Search/GlobalSearch';
import { SectionDoodles } from './components/Layout/SectionDoodles';
import { GoldenGearTrail } from './components/GoldenGearTrail/GoldenGearTrail';
import { HomePage } from './pages/Home/HomePage';
import { RoadmapPage } from './pages/Roadmap/RoadmapPage';
import { SkillsPage } from './pages/Skills/SkillsPage';
import { SpecializationsPage } from './pages/Specializations/SpecializationsPage';
import { ProjectsPage } from './pages/Projects/ProjectsPage';
import { ResourcesPage } from './pages/Resources/ResourcesPage';
import { CareersPage } from './pages/Careers/CareersPage';
import { OpportunitiesPage } from './pages/Opportunities/OpportunitiesPage';
import { StudentGuidePage } from './pages/StudentGuide/StudentGuidePage';
import { GlossaryPage } from './pages/Glossary/GlossaryPage';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [targetParam, setTargetParam] = useState<string | number | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = useCallback((section: SectionId, param?: string | number) => {
    setActiveSection(section);
    setTargetParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#090B0F] text-[#F4F5F7]">
      {/* Faint section-specific background SVG doodle motif */}
      <SectionDoodles section={activeSection} />

      {/* Subtle signature Golden Gear Trail following pointer and touch */}
      <GoldenGearTrail />

      {/* Top Navigation Bar with Crown Creator Toggle */}
      <Navbar
        activeSection={activeSection}
        onNavigate={(section) => navigate(section)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Skip-to-content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-50 focus:rounded-lg focus:bg-[#F2C14E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090B0F]"
      >
        Skip to main content
      </a>

      {/* Main Content */}
      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div key={activeSection} className="animate-page-enter">
          {activeSection === 'home' && <HomePage onNavigate={navigate} />}
          {activeSection === 'roadmap' && (
            <RoadmapPage
              initialSemester={typeof targetParam === 'number' ? targetParam : 1}
              onNavigate={navigate}
            />
          )}
          {activeSection === 'skills' && (
            <SkillsPage
              initialTarget={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'specializations' && (
            <SpecializationsPage
              initialSpecId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'projects' && (
            <ProjectsPage
              initialProjectId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'resources' && <ResourcesPage />}
          {activeSection === 'careers' && (
            <CareersPage
              initialCareerId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'opportunities' && (
            <OpportunitiesPage
              initialId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'student-guide' && (
            <StudentGuidePage
              initialSectionId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
          {activeSection === 'glossary' && (
            <GlossaryPage
              initialTermId={typeof targetParam === 'string' ? targetParam : undefined}
            />
          )}
        </div>
      </main>

      <Footer onNavigate={(section) => navigate(section)} />

      {/* Instant Client-Side Global Search Overlay */}
      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
