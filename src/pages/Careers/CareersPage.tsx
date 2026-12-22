import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { CAREERS } from '../../data/careers';
import { CareerPath, CareerTrack } from '../../types';
import { MetaLine, PageHeader } from '../../components/Cards/SharedUI';

interface CareersPageProps {
  initialCareerId?: string;
}

const TRACKS: ('All' | CareerTrack)[] = [
  'All',
  'Industry',
  'Higher Education & Research',
  'Independent & Alternative',
];

export function CareersPage({ initialCareerId }: CareersPageProps) {
  const [selectedTrack, setSelectedTrack] = useState<'All' | CareerTrack>('All');
  const [selectedId, setSelectedId] = useState<string>(initialCareerId ?? CAREERS[0].id);
  const [compareA, setCompareA] = useState<string>('sde');
  const [compareB, setCompareB] = useState<string>('aiml-eng');
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    if (initialCareerId && CAREERS.some((c) => c.id === initialCareerId)) {
      setSelectedId(initialCareerId);
      setShowComparison(false);
    }
  }, [initialCareerId]);

  const filtered = useMemo(() => {
    if (selectedTrack === 'All') return CAREERS;
    return CAREERS.filter((c) => c.track === selectedTrack);
  }, [selectedTrack]);

  const selectedCareer: CareerPath =
    CAREERS.find((c) => c.id === selectedId) ?? filtered[0] ?? CAREERS[0];

  const leftCareer = CAREERS.find((c) => c.id === compareA) ?? CAREERS[0];
  const rightCareer = CAREERS.find((c) => c.id === compareB) ?? CAREERS[1];

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Career Guide"
        title="Industry, Higher Education & Independent Pathways"
        description="Explore realistic roles and post-B.Tech options without salary hype or rankings. Compare any two paths side by side to see what foundations, tools, and preparation each expects."
      >
        <div className="no-print flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={showComparison}
            onClick={() => setShowComparison((prev) => !prev)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
              showComparison
                ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                : 'border-[#F2C14E]/45 bg-[#F2C14E]/10 text-[#FFD76A] hover:bg-[#F2C14E]/20'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            <span>{showComparison ? 'Back to Career Explorer' : 'Compare Two Career Paths'}</span>
          </button>
        </div>
      </PageHeader>

      {showComparison ? (
        <section className="animate-page-enter space-y-6">
          <div className="no-print grid grid-cols-1 gap-4 rounded-2xl border border-[#292F39] bg-[#10141A] p-5 sm:grid-cols-2">
            <div>
              <label htmlFor="compare-a" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
                First Career Path
              </label>
              <select
                id="compare-a"
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
              >
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.track})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="compare-b" className="mb-1.5 block text-xs font-medium text-[#A5ACB8]">
                Second Career Path
              </label>
              <select
                id="compare-b"
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-[#292F39] bg-[#141922] px-3 text-sm text-[#F4F5F7] focus:border-[#F2C14E] focus:outline-none"
              >
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.track})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#292F39] bg-[#141922] print-surface">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#292F39] bg-[#10141A]">
                  <th className="w-44 px-5 py-4 text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Dimension
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#F4F5F7] print-text-dark">
                    {leftCareer.title}
                    <div className="mt-0.5 text-xs font-normal text-[#A5ACB8]">{leftCareer.track}</div>
                  </th>
                  <th className="border-l border-[#292F39] px-5 py-4 font-semibold text-[#F4F5F7] print-text-dark">
                    {rightCareer.title}
                    <div className="mt-0.5 text-xs font-normal text-[#A5ACB8]">{rightCareer.track}</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292F39] text-[#A5ACB8] print-text-dark">
                <tr>
                  <td className="px-5 py-4 font-medium text-[#F4F5F7] print-text-dark align-top">
                    Typical Responsibilities
                  </td>
                  <td className="px-5 py-4 align-top leading-relaxed">{leftCareer.whatItInvolves}</td>
                  <td className="border-l border-[#292F39] px-5 py-4 align-top leading-relaxed">
                    {rightCareer.whatItInvolves}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-[#F4F5F7] print-text-dark align-top">
                    Core Skills
                  </td>
                  <td className="px-5 py-4 align-top">
                    <ul className="space-y-1">
                      {leftCareer.essentialSkills.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="border-l border-[#292F39] px-5 py-4 align-top">
                    <ul className="space-y-1">
                      {rightCareer.essentialSkills.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-[#F4F5F7] print-text-dark align-top">
                    Required Foundations
                  </td>
                  <td className="px-5 py-4 align-top">{leftCareer.foundations.join(' · ')}</td>
                  <td className="border-l border-[#292F39] px-5 py-4 align-top">
                    {rightCareer.foundations.join(' · ')}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-[#F4F5F7] print-text-dark align-top">
                    Relevant Tools
                  </td>
                  <td className="px-5 py-4 align-top">{leftCareer.relevantTools.join(' · ')}</td>
                  <td className="border-l border-[#292F39] px-5 py-4 align-top">
                    {rightCareer.relevantTools.join(' · ')}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-[#F4F5F7] print-text-dark align-top">
                    Learning Requirements
                  </td>
                  <td className="px-5 py-4 align-top leading-relaxed">{leftCareer.preparation}</td>
                  <td className="border-l border-[#292F39] px-5 py-4 align-top leading-relaxed">
                    {rightCareer.preparation}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="Career tracks">
            {TRACKS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(track)}
                  className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                      : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
              {filtered.map((career) => {
                const active = selectedCareer.id === career.id;
                return (
                  <button
                    key={career.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(career.id)}
                    className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#F2C14E] bg-[#F2C14E]/10'
                        : 'border-[#292F39] bg-[#141922] hover:border-[#F2C14E]/50'
                    }`}
                  >
                    <MetaLine items={[career.track]} />
                    <h2
                      className={`mt-1.5 text-base font-semibold ${
                        active ? 'text-[#FFD76A]' : 'text-[#F4F5F7]'
                      }`}
                    >
                      {career.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A5ACB8]">
                      {career.overview}
                    </p>
                  </button>
                );
              })}
            </div>

            <article className="print-surface rounded-2xl border border-[#292F39] bg-[#10141A] p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#292F39] pb-4">
                <div>
                  <MetaLine items={[selectedCareer.track]} />
                  <h2 className="mt-1.5 text-2xl font-semibold text-[#F4F5F7] print-text-dark">
                    {selectedCareer.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCompareA(selectedCareer.id);
                    setCompareB(selectedCareer.id === 'sde' ? 'gate-mtech' : 'sde');
                    setShowComparison(true);
                  }}
                  className="no-print text-xs font-medium text-[#FFD76A] hover:underline cursor-pointer"
                >
                  Compare with another path
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm leading-relaxed">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    What the role involves
                  </h3>
                  <p className="mt-1 text-[#A5ACB8] print-text-dark">
                    {selectedCareer.whatItInvolves}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Essential Skills
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-[#A5ACB8] print-text-dark">
                      {selectedCareer.essentialSkills.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Recommended Learning Order
                    </h3>
                    <ol className="mt-1.5 space-y-1 text-[#A5ACB8] print-text-dark">
                      {selectedCareer.learningOrder.map((step, i) => (
                        <li key={step} className="tabular-nums">
                          {i + 1}. {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#292F39] bg-[#141922] p-4 sm:grid-cols-2 print-surface">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Prerequisite Knowledge
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                      {selectedCareer.foundations.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Relevant Tools
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                      {selectedCareer.relevantTools.join(' · ')}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Suggested Projects
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-[#A5ACB8] print-text-dark">
                    {selectedCareer.suggestedProjects.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Interview or Examination Preparation
                  </h3>
                  <p className="mt-1 text-[#A5ACB8] print-text-dark">
                    {selectedCareer.preparation}
                  </p>
                </div>

                <div className="border-t border-[#292F39] pt-4">
                  <h3 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Possible Next Steps
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-[#F4F5F7] print-text-dark">
                    {selectedCareer.nextSteps.map((step) => (
                      <li key={step}>• {step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
