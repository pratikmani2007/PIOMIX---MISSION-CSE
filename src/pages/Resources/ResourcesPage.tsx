import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { RESOURCES, RESOURCE_TOPICS } from '../../data/resources';
import { ResourceType } from '../../types';
import { DisclaimerNote, MetaLine, PageHeader } from '../../components/Cards/SharedUI';

const RESOURCE_TYPES: ('All' | ResourceType)[] = [
  'All',
  'Academic Course',
  'OpenCourseWare',
  'Project Curriculum',
  'Documentation',
  'Short Practical Course',
  'Learning Path',
  'Practice Platform',
  'Book',
];

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'] as const;

export function ResourcesPage() {
  const [topic, setTopic] = useState<string>('All');
  const [type, setType] = useState<'All' | ResourceType>('All');
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESOURCES.filter((r) => {
      if (topic !== 'All' && !r.topics.includes(topic)) return false;
      if (type !== 'All' && r.type !== type) return false;
      if (level !== 'All' && r.level !== level) return false;
      if (q) {
        const hay = `${r.title} ${r.provider} ${r.author ?? ''} ${r.explanation} ${r.topics.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [topic, type, level, search]);

  const resetFilters = () => {
    setTopic('All');
    setType('All');
    setLevel('All');
    setSearch('');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Verified Resource Library"
        title="Curated Courses, Documentation, Platforms & Books"
        description="A disciplined library distinguishing academic courses, project-based curricula, official documentation, coding practice platforms, and standard textbooks — listed cleanly without external hyperlinks."
      />

      <DisclaimerNote text="Course schedules, enrolment availability, pricing, and certificate terms can change over time. Treat archived NPTEL runs as self-study references, and check your college library before purchasing textbooks. No resource titles are fabricated or externally linked here." />

      {/* Filters */}
      <section aria-label="Filter resources" className="no-print rounded-2xl border border-[#292F39] bg-[#10141A] p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="res-search" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Search Library
            </label>
            <input
              id="res-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Title, author, or provider..."
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] placeholder:text-[#A5ACB8]/70 focus:border-[#F2C14E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="res-topic" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Topic
            </label>
            <select
              id="res-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              <option value="All">All Topics</option>
              {RESOURCE_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-type" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Resource Type
            </label>
            <select
              id="res-type"
              value={type}
              onChange={(e) => setType(e.target.value as 'All' | ResourceType)}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              {RESOURCE_TYPES.map((rt) => (
                <option key={rt} value={rt}>
                  {rt === 'All' ? 'All Resource Types' : rt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-level" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Difficulty Level
            </label>
            <select
              id="res-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as (typeof LEVELS)[number])}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === 'All' ? 'Any Level' : lv}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#292F39] pt-3.5 text-xs text-[#A5ACB8]">
          <span className="tabular-nums">
            Showing <strong className="text-[#F4F5F7]">{filtered.length}</strong> of {RESOURCES.length} verified entries
          </span>
          {(topic !== 'All' || type !== 'All' || level !== 'All' || search) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-[#FFD76A] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#292F39] bg-[#141922] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#F4F5F7]">No resources matched your selection.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-[#F2C14E] px-4 py-2 text-sm font-semibold text-[#090B0F] hover:bg-[#FFD76A] cursor-pointer"
          >
            Show all verified resources
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <article
              key={res.id}
              className="print-surface print-break-inside-avoid flex flex-col justify-between rounded-2xl border border-[#292F39] bg-[#141922] p-5 transition-colors hover:border-[#373F4D]"
            >
              <div>
                <MetaLine items={[res.type, res.level]} />
                <h2 className="mt-2 text-base font-semibold leading-snug text-[#F4F5F7] print-text-dark">
                  {res.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#F2C14E] print-accent">
                  {res.author ? `${res.author}${res.edition ? ` — ${res.edition}` : ''}` : res.provider}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                  {res.explanation}
                </p>
                {res.note && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A5ACB8]/85 print-text-muted">
                    Note: {res.note}
                  </p>
                )}
              </div>

              <div className="mt-4 border-t border-[#292F39] pt-3">
                <p className="text-xs text-[#A5ACB8] print-text-muted">
                  Topics: {res.topics.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
