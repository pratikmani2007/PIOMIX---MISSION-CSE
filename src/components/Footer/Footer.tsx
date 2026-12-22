import { SectionId } from '../../types';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

const SHORTCUTS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'roadmap', label: '4-Year Roadmap' },
  { id: 'skills', label: 'Skill Navigator' },
  { id: 'specializations', label: 'Specialization Guide' },
  { id: 'projects', label: 'Project Hub' },
  { id: 'resources', label: 'Resource Library' },
  { id: 'careers', label: 'Career Guide' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'student-guide', label: 'Student Survival Guide' },
  { id: 'glossary', label: 'Technical Glossary' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="no-print relative z-10 mt-20 border-t border-[#292F39] bg-[#10141A]">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg font-bold tracking-tight text-[#F4F5F7]">
              PIOMIX <span className="text-[#F2C14E]">–</span> MISSION CSE
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#A5ACB8]">
              “Your four-year direction, one semester at a time.”
            </p>
            <p className="mt-5 text-sm font-medium text-[#F4F5F7]">
              Created with purpose by Pratik Mani.
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="mb-3 text-xs font-semibold tracking-wide text-[#F2C14E]">
              Handbook Sections
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
              {SHORTCUTS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-left text-sm text-[#A5ACB8] transition-colors hover:text-[#FFD76A] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#292F39] pt-6">
          <p className="max-w-4xl text-xs leading-relaxed text-[#A5ACB8]">
            This platform provides independent educational guidance. It does not replace official
            university syllabi, examination regulations or institutional advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
