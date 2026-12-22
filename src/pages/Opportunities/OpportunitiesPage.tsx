import { useEffect, useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { OPPORTUNITIES } from '../../data/opportunities';
import { MetaLine, PageHeader } from '../../components/Cards/SharedUI';

interface OpportunitiesPageProps {
  initialId?: string;
}

export function OpportunitiesPage({ initialId }: OpportunitiesPageProps) {
  const [selectedId, setSelectedId] = useState(initialId ?? OPPORTUNITIES[0].id);

  useEffect(() => {
    if (initialId && OPPORTUNITIES.some((o) => o.id === initialId)) {
      setSelectedId(initialId);
    }
  }, [initialId]);

  const opp = OPPORTUNITIES.find((o) => o.id === selectedId) ?? OPPORTUNITIES[0];

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Opportunities Guide"
        title="How to Prepare for Real Engineering Exposure"
        description="Evergreen preparation handbooks for hackathons, internships, open source, competitive programming, research, and entrepreneurship — without noisy expiring listings."
      />

      {/* Category Switcher */}
      <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="Opportunity guides">
        {OPPORTUNITIES.map((item) => {
          const active = item.id === opp.id;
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
              {item.title}
            </button>
          );
        })}
      </div>

      <article key={opp.id} className="animate-page-enter space-y-6">
        <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6 sm:p-8">
          <MetaLine items={['Evergreen Preparation Guide', opp.idealStage]} />
          <h2 className="mt-2 text-2xl font-semibold text-[#F4F5F7] sm:text-3xl print-text-dark">
            {opp.title}
          </h2>
          <p className="mt-3 max-w-[72ch] text-base leading-relaxed text-[#A5ACB8] print-text-dark">
            {opp.summary}
          </p>
        </section>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {opp.steps.map((step, i) => (
            <section
              key={step.heading}
              className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6"
            >
              <p className="text-xs font-semibold tabular-nums text-[#F2C14E] print-accent">
                0{i + 1}. Playbook Step
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#F4F5F7] print-text-dark">
                {step.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-muted">
                {step.guidance}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#292F39] pt-4 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                {step.points.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <section className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#10141A] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Readiness Checklist
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4F5F7] print-text-dark">
              {opp.practicalChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Common Pitfalls to Avoid
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {opp.commonPitfalls.map((pitfall) => (
                <li key={pitfall}>• {pitfall}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
