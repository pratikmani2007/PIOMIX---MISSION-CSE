import { useEffect, useState } from 'react';
import { BookOpen, Menu, Search, X } from 'lucide-react';
import { SectionId } from '../../types';
import { CrownProfile } from '../CrownProfile/CrownProfile';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; fullLabel: string }[] = [
  { id: 'home', label: 'Home', fullLabel: 'Home' },
  { id: 'roadmap', label: 'Roadmap', fullLabel: '4-Year Roadmap' },
  { id: 'skills', label: 'Skills', fullLabel: 'Skill Navigator' },
  { id: 'specializations', label: 'Specializations', fullLabel: 'Specialization Guide' },
  { id: 'projects', label: 'Projects', fullLabel: 'Project Hub' },
  { id: 'resources', label: 'Resources', fullLabel: 'Resource Library' },
  { id: 'careers', label: 'Careers', fullLabel: 'Career Guide' },
  { id: 'opportunities', label: 'Opportunities', fullLabel: 'Opportunities' },
  { id: 'student-guide', label: 'Guide', fullLabel: 'Student Survival Guide' },
];

export function Navbar({ activeSection, onNavigate, onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onOpenSearch]);

  const handleSelect = (id: SectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#292F39] bg-[#090B0F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark (single line) */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="text-left text-base font-bold tracking-tight text-[#F4F5F7] transition-colors hover:text-[#FFD76A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          PIOMIX <span className="text-[#F2C14E]">–</span> MISSION CSE
        </button>

        {/* Primary desktop navigation (single line at xl+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                title={item.fullLabel}
                onClick={() => handleSelect(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#FFD76A]'
                    : 'text-[#A5ACB8] hover:text-[#F4F5F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#F2C14E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right utility actions: Search, Glossary, Crown Creator Toggle, Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Open global search"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#A5ACB8] transition-colors hover:border-[#F2C14E]/50 hover:text-[#F4F5F7] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
            <span className="hidden sm:inline text-xs font-medium">Search</span>
          </button>

          <button
            type="button"
            aria-label="Open technical glossary"
            aria-current={activeSection === 'glossary' ? 'page' : undefined}
            onClick={() => handleSelect('glossary')}
            className={`hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeSection === 'glossary'
                ? 'border-[#F2C14E] bg-[#F2C14E]/15 text-[#FFD76A]'
                : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Glossary</span>
          </button>

          {/* Crown creator toggle at the absolute top */}
          <CrownProfile />

          {/* Drawer trigger below xl */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#292F39] bg-[#141922] text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/50 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="animate-page-enter xl:hidden border-t border-[#292F39] bg-[#10141A] px-4 py-4 sm:px-6"
        >
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-1.5 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F2C14E]/15 text-[#FFD76A]'
                      : 'text-[#F4F5F7] hover:bg-[#141922]'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-current={activeSection === 'glossary' ? 'page' : undefined}
              onClick={() => handleSelect('glossary')}
              className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'glossary'
                  ? 'bg-[#F2C14E]/15 text-[#FFD76A]'
                  : 'text-[#F4F5F7] hover:bg-[#141922]'
              }`}
            >
              <span>Technical Glossary</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
