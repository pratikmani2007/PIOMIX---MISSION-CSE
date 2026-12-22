import { useEffect, useRef, useState } from 'react';
import { Crown, ExternalLink, X } from 'lucide-react';

const COMMUNITY_URL = 'https://piomix-tech-enthusiasts-by-pratik.vercel.app/';

export function CrownProfile() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label="About the creator of PIOMIX – MISSION CSE"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="creator-crown-panel"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
          open
            ? 'border-[#F2C14E] bg-[#F2C14E]/15 text-[#FFD76A]'
            : 'border-[#292F39] bg-[#141922] text-[#F2C14E] hover:border-[#F2C14E]/60 hover:text-[#FFD76A]'
        }`}
      >
        <Crown className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      {open && (
        <div
          id="creator-crown-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="creator-panel-heading"
          className="animate-page-enter fixed inset-x-4 top-[70px] z-50 mx-auto max-h-[82vh] max-w-[420px] overflow-y-auto rounded-2xl border border-[#292F39] bg-[#10141A] p-6 shadow-2xl shadow-black/70 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+12px)] sm:w-[400px]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#292F39] pb-4">
            <div>
              <p className="text-xs font-medium text-[#F2C14E]">Platform Creator</p>
              <h2
                id="creator-panel-heading"
                className="mt-1 text-lg font-semibold text-[#F4F5F7]"
              >
                Created by Pratik Mani
              </h2>
              <p className="mt-1 text-sm text-[#A5ACB8]">
                B.Tech Computer Science and Engineering student
                <br />
                Adamas University
              </p>
            </div>
            <button
              type="button"
              aria-label="Close creator panel"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#A5ACB8] transition-colors hover:bg-[#141922] hover:text-[#F4F5F7] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-5 text-sm leading-relaxed">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#F4F5F7]">
                Interests and passions
              </h3>
              <ul className="mt-2 space-y-1.5 text-[#A5ACB8]">
                <li>• Technology and software development</li>
                <li>• Building practical digital products</li>
                <li>• Hackathons and technical competitions</li>
                <li>• Learning and exploring emerging technologies</li>
                <li>• Developing student communities</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#F4F5F7]">
                Why I created this platform
              </h3>
              <p className="mt-2 text-[#A5ACB8]">
                “I created PIOMIX – MISSION CSE with a simple purpose: to help B.Tech CSE students
                find direction throughout their engineering journey. Many students enter college
                without knowing which skills matter, what they should learn first, which
                opportunities they should explore or how to connect academic knowledge with
                practical development. This platform is my attempt to bring that guidance together
                in one organized place.”
              </p>
            </div>

            <div className="border-t border-[#292F39] pt-4">
              <p className="mb-3 text-xs text-[#A5ACB8]">PIOMIX community connection</p>
              <a
                href={COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-glow-subtle flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F2C14E] px-4 py-2.5 text-sm font-semibold text-[#090B0F] transition-colors hover:bg-[#FFD76A]"
              >
                <span>Explore PIOMIX – TECH ENTHUSIASTS</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
