import { SectionId } from '../../types';

interface SectionDoodlesProps {
  section: SectionId;
}

/**
 * Faint, theme-specific inline SVG background patterns rendered at 3–6% opacity.
 * Strictly pointer-events-none and aria-hidden so text readability is never compromised.
 */
export function SectionDoodles({ section }: SectionDoodlesProps) {
  return (
    <div
      aria-hidden="true"
      className="section-doodle pointer-events-none fixed inset-0 z-0 overflow-hidden select-none opacity-[0.045]"
    >
      {section === 'home' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-home" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M0 60 H120 M60 0 V120" stroke="#F2C14E" strokeWidth="0.6" />
              <circle cx="60" cy="60" r="3" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <path d="M20 20 L40 20 L60 40" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
              <circle cx="20" cy="20" r="2" fill="#F2C14E" />
              <path d="M100 100 L80 100 L60 80" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
              <rect x="96" y="16" width="8" height="8" fill="none" stroke="#F4F5F7" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-home)" />
        </svg>
      )}

      {section === 'roadmap' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-roadmap" width="180" height="140" patternUnits="userSpaceOnUse">
              <path d="M10 70 H60 Q85 70 90 45 T120 20 H170" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <path d="M10 110 H70 Q95 110 115 90 T170 80" fill="none" stroke="#F4F5F7" strokeWidth="0.7" strokeDasharray="4 4" />
              <circle cx="60" cy="70" r="4" fill="none" stroke="#F2C14E" strokeWidth="1.2" />
              <circle cx="120" cy="20" r="4" fill="#F2C14E" />
              <path d="M164 16 L172 20 L164 24" fill="none" stroke="#F2C14E" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-roadmap)" />
        </svg>
      )}

      {section === 'skills' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-skills" width="160" height="140" patternUnits="userSpaceOnUse">
              <path d="M35 30 L20 50 L35 70" fill="none" stroke="#F2C14E" strokeWidth="1.1" />
              <path d="M65 30 L80 50 L65 70" fill="none" stroke="#F2C14E" strokeWidth="1.1" />
              <line x1="56" y1="26" x2="44" y2="74" stroke="#F4F5F7" strokeWidth="0.9" />
              <circle cx="120" cy="95" r="5" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <circle cx="145" cy="60" r="4" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
              <circle cx="95" cy="120" r="4" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
              <path d="M120 95 L145 60 M120 95 L95 120" stroke="#F2C14E" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-skills)" />
        </svg>
      )}

      {section === 'specializations' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-spec" width="180" height="160" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="40" r="4" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <circle cx="30" cy="110" r="4" fill="none" stroke="#F4F5F7" strokeWidth="1" />
              <circle cx="90" cy="75" r="5" fill="none" stroke="#F2C14E" strokeWidth="1.1" />
              <circle cx="150" cy="35" r="4" fill="none" stroke="#F4F5F7" strokeWidth="1" />
              <circle cx="150" cy="120" r="4" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <path d="M34 40 L86 73 M34 110 L86 77 M95 73 L146 37 M95 77 L146 118" stroke="#F4F5F7" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-spec)" />
        </svg>
      )}

      {section === 'projects' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-projects" width="190" height="150" patternUnits="userSpaceOnUse">
              <rect x="20" y="20" width="90" height="60" rx="4" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
              <line x1="20" y1="34" x2="110" y2="34" stroke="#F2C14E" strokeWidth="0.7" />
              <rect x="30" y="44" width="24" height="24" fill="none" stroke="#F4F5F7" strokeWidth="0.7" />
              <line x1="64" y1="48" x2="98" y2="48" stroke="#F4F5F7" strokeWidth="0.8" />
              <line x1="64" y1="58" x2="90" y2="58" stroke="#F4F5F7" strokeWidth="0.8" />
              <polygon points="145,85 170,100 170,125 145,140 120,125 120,100" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-projects)" />
        </svg>
      )}

      {section === 'resources' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-resources" width="160" height="140" patternUnits="userSpaceOnUse">
              <path d="M24 25 H62 V85 H24 Z M32 37 H54 M32 49 H54 M32 61 H46" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
              <path d="M92 48 C108 42 122 48 122 48 V105 C122 105 108 98 92 105 C76 98 62 105 62 105 V48 C62 48 76 42 92 48 Z M92 48 V105" fill="none" stroke="#F4F5F7" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-resources)" />
        </svg>
      )}

      {section === 'careers' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-careers" width="180" height="150" patternUnits="userSpaceOnUse">
              <path d="M90 135 V75 M90 75 L40 30 M90 75 L140 30 M90 75 V20" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
              <path d="M35 30 H45 M35 25 L40 30" fill="none" stroke="#F2C14E" strokeWidth="0.8" />
              <circle cx="90" cy="20" r="3" fill="#F2C14E" />
              <circle cx="140" cy="30" r="3" fill="none" stroke="#F4F5F7" strokeWidth="1" />
              <circle cx="40" cy="30" r="3" fill="none" stroke="#F4F5F7" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-careers)" />
        </svg>
      )}

      {section === 'opportunities' && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-opp" width="170" height="150" patternUnits="userSpaceOnUse">
              <path d="M40 30 H70 V48 C70 59 62 66 55 66 C48 66 40 59 40 48 Z M55 66 V78 M45 78 H65" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
              <path d="M120 115 V65 L148 76 L120 88" fill="none" stroke="#F4F5F7" strokeWidth="0.9" />
              <circle cx="96" cy="40" r="2.5" fill="#F4F5F7" />
              <circle cx="30" cy="110" r="2.5" fill="#F2C14E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-opp)" />
        </svg>
      )}

      {(section === 'student-guide' || section === 'glossary') && (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle-guide" width="140" height="120" patternUnits="userSpaceOnUse">
              <line x1="0" y1="30" x2="140" y2="30" stroke="#F4F5F7" strokeWidth="0.6" />
              <line x1="0" y1="60" x2="140" y2="60" stroke="#F4F5F7" strokeWidth="0.6" />
              <line x1="0" y1="90" x2="140" y2="90" stroke="#F4F5F7" strokeWidth="0.6" />
              <rect x="20" y="21" width="10" height="10" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
              <path d="M22 26 L25 29 L31 22" fill="none" stroke="#F2C14E" strokeWidth="1" />
              <rect x="20" y="51" width="10" height="10" fill="none" stroke="#F2C14E" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-guide)" />
        </svg>
      )}
    </div>
  );
}
