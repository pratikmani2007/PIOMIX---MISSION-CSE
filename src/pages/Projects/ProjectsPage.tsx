import { useEffect, useMemo, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../../data/projects';
import { ProjectCategory, ProjectDifficulty, ProjectEntry } from '../../types';
import { MetaLine, PageHeader } from '../../components/Cards/SharedUI';
import { downloadProjectPlanningGuide } from '../../utils/print';

interface ProjectsPageProps {
  initialProjectId?: string;
}

const DIFFICULTIES: ('All' | ProjectDifficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const MODES = ['All', 'Individual', 'Team'] as const;

export function ProjectsPage({ initialProjectId }: ProjectsPageProps) {
  const [difficulty, setDifficulty] = useState<'All' | ProjectDifficulty>('All');
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [semester, setSemester] = useState<'All' | number>('All');
  const [language, setLanguage] = useState<string>('All');
  const [mode, setMode] = useState<(typeof MODES)[number]>('All');
  const [selectedId, setSelectedId] = useState<string>(initialProjectId ?? PROJECTS[0].id);

  useEffect(() => {
    if (initialProjectId && PROJECTS.some((p) => p.id === initialProjectId)) {
      setSelectedId(initialProjectId);
    }
  }, [initialProjectId]);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    for (const p of PROJECTS) {
      for (const l of p.languages) set.add(l);
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (difficulty !== 'All' && p.difficulty !== difficulty) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (semester !== 'All' && !p.semesters.includes(semester)) return false;
      if (language !== 'All' && !p.languages.includes(language)) return false;
      if (mode !== 'All' && !p.mode.includes(mode)) return false;
      return true;
    });
  }, [difficulty, category, semester, language, mode]);

  const selectedProject: ProjectEntry | undefined =
    filtered.find((p) => p.id === selectedId) ?? filtered[0];

  const resetFilters = () => {
    setDifficulty('All');
    setCategory('All');
    setSemester('All');
    setLanguage('All');
    setMode('All');
  };

  const hasFilters =
    difficulty !== 'All' || category !== 'All' || semester !== 'All' || language !== 'All' || mode !== 'All';

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Project Hub"
        title="Build Projects That Solve Identifiable Problems"
        description="A curated library of 24 practical, non-repetitive engineering projects spanning all eight semesters — complete with problem statements, development stages, and learning outcomes."
        onDownload={() => downloadProjectPlanningGuide()}
        downloadLabel="Download Planning Guide"
      />

      {/* Filter Bar */}
      <section aria-label="Filter projects" className="no-print rounded-2xl border border-[#292F39] bg-[#10141A] p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="proj-difficulty" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Difficulty
            </label>
            <select
              id="proj-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'All' | ProjectDifficulty)}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-category" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Category
            </label>
            <select
              id="proj-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'All' | ProjectCategory)}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-sem" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Recommended Semester
            </label>
            <select
              id="proj-sem"
              value={semester}
              onChange={(e) =>
                setSemester(e.target.value === 'All' ? 'All' : Number(e.target.value))
              }
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              <option value="All">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  Semester {n}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-lang" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Language / Stack
            </label>
            <select
              id="proj-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              {allLanguages.map((l) => (
                <option key={l} value={l}>
                  {l === 'All' ? 'All Languages' : l}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-mode" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
              Project Format
            </label>
            <select
              id="proj-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as (typeof MODES)[number])}
              className="min-h-[40px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {m === 'All' ? 'Individual or Team' : m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#292F39] pt-3.5 text-xs text-[#A5ACB8]">
          <span className="tabular-nums">
            Showing <strong className="text-[#F4F5F7]">{filtered.length}</strong> of {PROJECTS.length} curated projects
          </span>
          {hasFilters && (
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
          <p className="text-base font-medium text-[#F4F5F7]">No projects match those filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-[#F2C14E] px-4 py-2 text-sm font-semibold text-[#090B0F] hover:bg-[#FFD76A] cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Project List */}
          <div className="space-y-3 lg:col-span-5">
            {filtered.map((project) => {
              const active = selectedProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(project.id)}
                  className={`block w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#F2C14E] bg-[#F2C14E]/10'
                      : 'border-[#292F39] bg-[#141922] hover:border-[#F2C14E]/50'
                  }`}
                >
                  <MetaLine items={[project.difficulty, project.category, project.recommendedSemester]} />
                  <h3
                    className={`mt-1.5 text-base font-semibold ${
                      active ? 'text-[#FFD76A]' : 'text-[#F4F5F7]'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A5ACB8]">
                    {project.problemStatement}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Project Blueprint */}
          {selectedProject && (
            <article className="print-surface rounded-2xl border border-[#292F39] bg-[#10141A] p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-7">
              <div className="flex flex-col gap-4 border-b border-[#292F39] pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <MetaLine
                    items={[
                      selectedProject.difficulty,
                      selectedProject.category,
                      selectedProject.recommendedSemester,
                      selectedProject.mode,
                    ]}
                  />
                  <h2 className="mt-2 text-2xl font-semibold text-[#F4F5F7] print-text-dark">
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => downloadProjectPlanningGuide(selectedProject)}
                  className="no-print inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#F2C14E]/40 bg-[#F2C14E]/10 px-3 py-1.5 text-xs font-medium text-[#FFD76A] hover:bg-[#F2C14E]/20 cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Sheet</span>
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm leading-relaxed">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Problem Statement
                  </h3>
                  <p className="mt-1 text-[#A5ACB8] print-text-dark">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Project Objective
                  </h3>
                  <p className="mt-1 text-[#F4F5F7] print-text-dark">{selectedProject.objective}</p>
                </div>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#292F39] bg-[#141922] p-4 sm:grid-cols-2 print-surface">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Required Prerequisites
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                      {selectedProject.prerequisites.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Suggested Tech Stack
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                      {selectedProject.techStack.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Main Features
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[#A5ACB8] print-text-dark">
                      {selectedProject.mainFeatures.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Development Stages
                    </h3>
                    <ol className="mt-2 space-y-1.5 text-[#A5ACB8] print-text-dark">
                      {selectedProject.developmentStages.map((s, i) => (
                        <li key={s} className="tabular-nums">
                          {i + 1}. {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 border-t border-[#292F39] pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Optional Advanced Features
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[#A5ACB8] print-text-dark">
                      {selectedProject.optionalAdvanced.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Expected Learning Outcomes
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[#F4F5F7] print-text-dark">
                      {selectedProject.learningOutcomes.map((o) => (
                        <li key={o}>• {o}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
