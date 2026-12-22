import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SearchResult, SectionId } from '../../types';
import { buildSearchIndex, searchHandbook } from '../../utils/search';

interface GlobalSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId, targetParam?: string | number) => void;
}

const SUGGESTED_QUERIES = ['DSA', 'Semester 3', 'SQL', 'AI', 'Resume', 'Git', 'OS', 'Hackathons'];

export function GlobalSearch({ open, onClose, onNavigate }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => searchHandbook(query, index), [query, index]);

  const groupedResults = useMemo(() => {
    const map = new Map<string, SearchResult[]>();
    for (const item of results) {
      const existing = map.get(item.sectionLabel) ?? [];
      existing.push(item);
      map.set(item.sectionLabel, existing);
    }
    return Array.from(map.entries());
  }, [results]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 30);

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search the handbook"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[#090B0F]/80 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-page-enter flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#292F39] bg-[#10141A] shadow-2xl shadow-black/70">
        <div className="flex items-center gap-3 border-b border-[#292F39] px-4 py-3.5 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-[#F2C14E]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search semesters, skills, projects, resources, careers, or terms..."
            aria-label="Search handbook content"
            className="w-full bg-transparent text-sm text-[#F4F5F7] placeholder:text-[#A5ACB8]/70 focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#A5ACB8] hover:text-[#F4F5F7] cursor-pointer whitespace-nowrap"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#A5ACB8] hover:bg-[#141922] hover:text-[#F4F5F7] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div className="space-y-4">
              <p className="text-sm text-[#A5ACB8]">
                Search across all 8 semesters, skills, 24 projects, verified resources, career paths,
                student guidance, and 36 glossary definitions.
              </p>
              <div>
                <p className="mb-2.5 text-xs font-medium text-[#A5ACB8]">Try searching for</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUERIES.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setQuery(suggestion)}
                      className="rounded-lg border border-[#292F39] bg-[#141922] px-3 py-1.5 text-xs font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/60 hover:text-[#FFD76A] cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-[#F4F5F7]">No results found for “{query}”.</p>
              <p className="mt-1 text-xs text-[#A5ACB8]">
                Try a broader keyword such as Python, DBMS, OS, Cloud, or Internship.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedResults.map(([group, items]) => (
                <div key={group}>
                  <h3 className="mb-2.5 text-xs font-semibold tracking-wide text-[#F2C14E]">
                    {group} ({items.length})
                  </h3>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onNavigate(item.section, item.targetParam);
                          onClose();
                        }}
                        className="group flex w-full items-start justify-between gap-4 rounded-xl border border-[#292F39] bg-[#141922] px-4 py-3 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs text-[#A5ACB8]/85">{item.category}</div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A5ACB8]">
                            {item.snippet}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#A5ACB8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F2C14E]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
