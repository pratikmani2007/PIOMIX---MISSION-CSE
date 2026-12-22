import { useEffect, useState } from 'react';
import { SPECIALIZATIONS } from '../../data/specializations';
import { DisclaimerNote, MetaLine, PageHeader } from '../../components/Cards/SharedUI';

interface SpecializationsPageProps {
  initialSpecId?: string;
}

export function SpecializationsPage({ initialSpecId }: SpecializationsPageProps) {
  const [selectedId, setSelectedId] = useState(initialSpecId ?? SPECIALIZATIONS[0].id);

  useEffect(() => {
    if (initialSpecId && SPECIALIZATIONS.some((s) => s.id === initialSpecId)) {
      setSelectedId(initialSpecId);
    }
  }, [initialSpecId]);

  const spec = SPECIALIZATIONS.find((s) => s.id === selectedId) ?? SPECIALIZATIONS[0];

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Specialization Guide"
        title="How Core CSE Connects to Specialized Domains"
        description="Your common four-year foundation opens every specialization below. Explore what each field genuinely involves — without ranking one domain above another."
      />

      <DisclaimerNote text="Specializations build directly on common CSE fundamentals (programming, DSA, math, DBMS, OS, and networking). Test one domain calmly through a small prototype in Year 3 before committing heavily." />

      {/* Specialization Tab Bar */}
      <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="CSE Specializations">
        {SPECIALIZATIONS.map((item) => {
          const active = item.id === spec.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[40px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                  : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
              }`}
            >
              {item.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Selected Specialization Detail */}
      <article key={spec.id} className="animate-page-enter space-y-6">
        <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6 sm:p-8">
          <MetaLine items={['Domain Overview', 'Complements Common Roadmap']} />
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl print-text-dark">
            {spec.title}
          </h2>
          <p className="mt-3 max-w-[74ch] text-base leading-relaxed text-[#FFD76A] print-accent">
            {spec.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#292F39] pt-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#F4F5F7] print-text-dark">
                What this domain actually involves
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                {spec.whatItInvolves}
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-[#F4F5F7] print-text-dark">
                  Who might enjoy this domain
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                  {spec.whoMightEnjoy}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F4F5F7] print-text-dark">
                  Why common CSE fundamentals matter here
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                  {spec.whyCoreMatters}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Essential Foundational Skills */}
          <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
              Essential Foundational Skills
            </h3>
            <div className="mt-4 space-y-3.5">
              {spec.foundationalSkills.map((fs) => (
                <div
                  key={fs.skill}
                  className="rounded-xl border border-[#292F39] bg-[#10141A] p-4 print-surface"
                >
                  <MetaLine items={[fs.priority]} />
                  <h4 className="mt-1 text-sm font-semibold text-[#F4F5F7] print-text-dark">
                    {fs.skill}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                    {fs.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Sequence & Tools */}
          <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                Recommended Learning Sequence
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                {spec.learningSequence.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="shrink-0 font-semibold tabular-nums text-[#F2C14E] print-accent">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[#292F39] pt-5">
              <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
                Tools Worth Exploring
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-muted">
                {spec.tools.join(' · ')}
              </p>
            </div>
          </section>
        </div>

        {/* Projects & Career Opportunities */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Suggested Beginner Projects
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {spec.beginnerProjects.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </section>

          <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Suggested Intermediate Projects
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {spec.intermediateProjects.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </section>

          <section className="print-surface rounded-2xl border border-[#292F39] bg-[#10141A] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Career Opportunities
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {spec.careerOpportunities.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
