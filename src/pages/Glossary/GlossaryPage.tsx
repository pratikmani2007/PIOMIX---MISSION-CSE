import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY } from '../../data/glossary';
import { MetaLine, PageHeader } from '../../components/Cards/SharedUI';

interface GlossaryPageProps {
  initialTermId?: string;
}

export function GlossaryPage({ initialTermId }: GlossaryPageProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (!initialTermId) return;
    const found = GLOSSARY.find((t) => t.id === initialTermId);
    if (found) {
      setSelectedCategory('All');
      setQuery(found.term);
    }
  }, [initialTermId]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const entry of GLOSSARY) set.add(entry.category);
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((entry) => {
      if (selectedCategory !== 'All' && entry.category !== selectedCategory) return false;
      if (q) {
        const hay = `${entry.term} ${entry.category} ${entry.simpleExplanation} ${entry.technicalContext} ${entry.example}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Technical Glossary"
        title="Plain-Language CSE Terminology"
        description="Searchable definitions explaining core computer science vocabulary clearly enough for first-year students — paired with technical context and practical examples."
      />

      <section aria-label="Filter glossary" className="no-print rounded-2xl border border-[#292F39] bg-[#10141A] p-5 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F2C14E]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a term (e.g. Recursion, Kernel, API, ACID, Containerization)..."
            aria-label="Search technical glossary"
            className="min-h-[44px] w-full rounded-lg border border-[#292F39] bg-[#141922] pl-10 pr-4 text-sm text-[#F4F5F7] placeholder:text-[#A5ACB8]/70 focus:border-[#F2C14E] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Glossary categories">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                    : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#292F39] bg-[#141922] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#F4F5F7]">No glossary entries found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 rounded-lg bg-[#F2C14E] px-4 py-2 text-sm font-semibold text-[#090B0F] hover:bg-[#FFD76A] cursor-pointer"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6"
            >
              <MetaLine items={[entry.category]} />
              <h2 className="mt-1.5 text-xl font-semibold text-[#F4F5F7] print-text-dark">
                {entry.term}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4F5F7]/90 print-text-dark">
                {entry.simpleExplanation}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                <strong className="font-semibold text-[#F2C14E] print-accent">Technical context: </strong>
                {entry.technicalContext}
              </p>
              <div className="mt-3 rounded-lg border border-[#292F39] bg-[#10141A] px-3.5 py-2.5 text-xs leading-relaxed text-[#A5ACB8] print-surface print-text-dark">
                <strong className="font-semibold text-[#F4F5F7] print-text-dark">Example: </strong>
                {entry.example}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
