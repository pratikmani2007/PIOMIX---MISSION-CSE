import { useEffect, useState } from 'react';
import { QUICK_REFERENCES, SURVIVAL_SECTIONS } from '../../data/studentGuide';
import { DisclaimerNote, PageHeader } from '../../components/Cards/SharedUI';
import { downloadAcademicGuide } from '../../utils/print';

interface StudentGuidePageProps {
  initialSectionId?: string;
}

export function StudentGuidePage({ initialSectionId }: StudentGuidePageProps) {
  const [activeTab, setActiveTab] = useState<string>(initialSectionId ?? SURVIVAL_SECTIONS[0].id);

  useEffect(() => {
    if (
      initialSectionId &&
      (initialSectionId === 'quick-ref' ||
        SURVIVAL_SECTIONS.some((s) => s.id === initialSectionId))
    ) {
      setActiveTab(initialSectionId);
    }
  }, [initialSectionId]);

  const currentSection = SURVIVAL_SECTIONS.find((s) => s.id === activeTab);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Student Survival Guide"
        title="Practical Habits for Four Balanced Years"
        description="Real-world guidance on semester exams, lab evaluations, steady coding habits, personal growth, common mistakes, and concise engineering quick-reference cards."
        onDownload={downloadAcademicGuide}
        downloadLabel="Download Academic Guide"
      />

      <DisclaimerNote text="Always follow your own university's attendance rules, internal grading schemes, and official examination regulations. Academic guidance here supports — and never replaces — institutional advice." />

      {/* Section Tabs */}
      <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="Student survival sections">
        {SURVIVAL_SECTIONS.map((sec) => {
          const active = activeTab === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(sec.id)}
              className={`min-h-[40px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                  : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
              }`}
            >
              {sec.title}
            </button>
          );
        })}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quick-ref'}
          onClick={() => setActiveTab('quick-ref')}
          className={`min-h-[40px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'quick-ref'
              ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
              : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
          }`}
        >
          Quick Reference Cards
        </button>
      </div>

      {activeTab === 'quick-ref' ? (
        <section className="animate-page-enter space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-[#F4F5F7] print-text-dark">
              Quick Reference Sheets
            </h2>
            <p className="mt-1 text-sm text-[#A5ACB8] print-text-muted">
              Concise cheat cards for common Git commands, Big-O growth, SQL clauses, Linux basics,
              programming checks, and HTTP status codes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {QUICK_REFERENCES.map((card) => (
              <div
                key={card.id}
                className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6"
              >
                <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-[#A5ACB8] print-text-muted">{card.subtitle}</p>

                <dl className="mt-4 divide-y divide-[#292F39] text-sm">
                  {card.entries.map((entry) => (
                    <div
                      key={entry.syntax}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3"
                    >
                      <dt className="font-mono text-xs font-medium text-[#FFD76A] sm:col-span-5 print-accent">
                        {entry.syntax}
                      </dt>
                      <dd className="text-xs leading-relaxed text-[#A5ACB8] sm:col-span-7 print-text-dark">
                        {entry.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      ) : (
        currentSection && (
          <section key={currentSection.id} className="animate-page-enter space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#F4F5F7] print-text-dark">
                {currentSection.title}
              </h2>
              <p className="mt-1 text-sm text-[#A5ACB8] print-text-muted">
                {currentSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {currentSection.items.map((item) => (
                <article
                  key={item.title}
                  className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6"
                >
                  <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#292F39] pt-4 text-sm leading-relaxed text-[#F4F5F7]/90 print-text-dark">
                    {item.actionable.map((a) => (
                      <li key={a} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2C14E]"
                          aria-hidden="true"
                        />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )
      )}
    </div>
  );
}
