import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, Download } from 'lucide-react';
import { SEMESTERS, YEAR_GROUPS } from '../../data/semesters';
import { SectionId } from '../../types';
import { DisclaimerNote, MetaLine, PageHeader } from '../../components/Cards/SharedUI';
import { AccordionItem } from '../../components/Accordion/Accordion';
import { downloadFourYearSummary, downloadSemesterGuide } from '../../utils/print';

interface RoadmapPageProps {
  initialSemester?: number;
  onNavigate: (section: SectionId, targetParam?: string | number) => void;
}

export function RoadmapPage({ initialSemester = 1, onNavigate }: RoadmapPageProps) {
  const [selectedSem, setSelectedSem] = useState<number>(initialSemester);

  useEffect(() => {
    if (initialSemester >= 1 && initialSemester <= 8) {
      setSelectedSem(initialSemester);
    }
  }, [initialSemester]);

  const sem = SEMESTERS.find((s) => s.number === selectedSem) ?? SEMESTERS[0];

  const handleSelectSemester = (num: number) => {
    setSelectedSem(num);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Four-Year Common Foundation"
        title="4-Year B.Tech CSE Roadmap"
        description="One structured, foundational roadmap across all eight semesters — designed to prepare you equally well for AI/ML, Data Science, Cybersecurity, Cloud Computing, IoT, or Software Engineering."
        onDownload={() => downloadSemesterGuide(sem)}
        downloadLabel={`Download Sem ${sem.number}`}
      >
        <div className="no-print flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={downloadFourYearSummary}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#292F39] bg-[#141922] px-3.5 py-1.5 text-xs font-medium text-[#A5ACB8] transition-colors hover:border-[#F2C14E]/50 hover:text-[#FFD76A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#F2C14E]" aria-hidden="true" />
            <span>Download Full 4-Year Summary</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('specializations')}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#FFD76A] hover:underline cursor-pointer"
          >
            <span>See how this maps to specializations</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </PageHeader>

      {/* Academic Disclaimer */}
      <DisclaimerNote text="This is a suggested extracurricular and professional development roadmap. University syllabi, subject sequences, credits, and examination requirements differ across Indian institutions. Always prioritize your own university's official academic syllabus and examination regulations." />

      {/* Interactive Year & 8-Semester Selector */}
      <nav aria-label="Semester selector" className="no-print rounded-2xl border border-[#292F39] bg-[#10141A] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {YEAR_GROUPS.map((group) => (
            <div key={group.year} className="space-y-2">
              <div className="text-xs font-medium text-[#A5ACB8]">
                <span className="font-semibold text-[#F4F5F7]">{group.label}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{group.theme}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {group.semesters.map((num) => {
                  const active = selectedSem === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectSemester(num)}
                      className={`flex min-h-[42px] items-center justify-center rounded-lg border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                          : 'border-[#292F39] bg-[#141922] text-[#F4F5F7] hover:border-[#F2C14E]/60 hover:text-[#FFD76A]'
                      }`}
                    >
                      Sem {num}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Dedicated Semester Content View */}
      <article className="animate-page-enter space-y-6" key={sem.number}>
        {/* 1. Semester Overview Card */}
        <section className="print-surface rounded-2xl border border-[#292F39] bg-[#141922] p-6 sm:p-8">
          <MetaLine items={[`Year ${sem.year}`, sem.yearTheme, `Semester ${sem.number} of 8`]} />
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl print-text-dark">
            Semester {sem.number}: {sem.title}
          </h2>
          <p className="mt-2 text-base font-medium text-[#FFD76A] print-accent">{sem.tagline}</p>
          <p className="mt-4 max-w-[74ch] text-sm leading-relaxed text-[#A5ACB8] sm:text-base print-text-dark">
            {sem.overview}
          </p>

          {/* 2. Main Objectives & 3. What to Learn */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#292F39] pt-7 md:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
                Main Objectives
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                {sem.objectives.map((obj) => (
                  <li key={obj} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2C14E]" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
                What to Learn
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                {sem.whatToLearn.map((topic) => (
                  <li key={topic} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2C14E]" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Programming Languages */}
        <section className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
          <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
            Programming Languages
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {sem.programmingLanguages.map((lang) => (
              <div
                key={lang.name}
                className="rounded-xl border border-[#292F39] bg-[#10141A] p-4 print-surface"
              >
                <MetaLine items={[lang.priority]} />
                <h4 className="mt-1.5 text-base font-semibold text-[#F4F5F7] print-text-dark">
                  {lang.name}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5ACB8] print-text-muted">
                  {lang.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Technical Skills (Detailed Breakdown) */}
        <section className="space-y-3">
          <h3 className="text-xl font-semibold text-[#F4F5F7] print-text-dark">
            Technical Skills Breakdown
          </h3>
          {sem.technicalSkills.map((skill, idx) => (
            <AccordionItem
              key={skill.name}
              id={`sem-${sem.number}-skill-${idx}`}
              title={skill.name}
              subtitle={`${skill.priority} · Target: ${skill.targetLevel}`}
              defaultOpen={idx === 0}
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      What it is
                    </h4>
                    <p className="mt-1">{skill.whatItIs}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Why it matters
                    </h4>
                    <p className="mt-1">{skill.whyItMatters}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Why this is the right stage
                    </h4>
                    <p className="mt-1">{skill.whyThisStage}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Topics to cover
                    </h4>
                    <ul className="mt-1.5 space-y-1.5">
                      {skill.topics.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Prerequisites
                    </h4>
                    <p className="mt-1">{skill.prerequisites.join(' · ')}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                      Target level
                    </h4>
                    <p className="mt-1 text-[#F4F5F7] print-text-dark">{skill.targetLevel}</p>
                  </div>
                </div>
              </div>
            </AccordionItem>
          ))}
        </section>

        {/* 6. Tools, 7. Platforms & 8. Verified Specific Resources */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                Tools to Explore
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                {sem.toolsToExplore.map((tool) => (
                  <li key={tool.name} className="border-b border-[#292F39]/70 pb-3 last:border-b-0 last:pb-0">
                    <span className="font-semibold text-[#F4F5F7] print-text-dark">{tool.name}</span>
                    <p className="mt-0.5 text-[#A5ACB8] print-text-muted">{tool.purpose}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#292F39] pt-5">
              <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                Recommended Learning Platforms
              </h3>
              <ul className="mt-3 space-y-3 text-sm">
                {sem.recommendedPlatforms.map((plat) => (
                  <li key={plat.name} className="border-b border-[#292F39]/70 pb-3 last:border-b-0 last:pb-0">
                    <span className="font-semibold text-[#F4F5F7] print-text-dark">{plat.name}</span>
                    <p className="mt-0.5 text-[#A5ACB8] print-text-muted">{plat.usage}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
              Specific Learning Resources
            </h3>
            <p className="mt-1 text-xs text-[#A5ACB8] print-text-muted">
              Verified titles referenced without external links. Availability and pricing may vary.
            </p>
            <div className="mt-4 space-y-4">
              {sem.specificResources.map((res) => (
                <div
                  key={res.title}
                  className="rounded-xl border border-[#292F39] bg-[#10141A] p-4 print-surface"
                >
                  <MetaLine items={[res.provider, res.type]} />
                  <h4 className="mt-1 text-sm font-semibold text-[#F4F5F7] print-text-dark">
                    {res.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                    {res.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Recommended Projects */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-xl font-semibold text-[#F4F5F7] print-text-dark">
              Recommended Projects
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="no-print text-xs font-medium text-[#FFD76A] hover:underline cursor-pointer"
            >
              Browse full Project Hub
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {sem.recommendedProjects.map((project) => (
              <div
                key={project.title}
                className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6"
              >
                <h4 className="text-lg font-semibold text-[#F4F5F7] print-text-dark">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                  <strong className="font-semibold text-[#F4F5F7] print-text-dark">Problem: </strong>
                  {project.problemStatement}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
                  <strong className="font-semibold text-[#F4F5F7] print-text-dark">Objective: </strong>
                  {project.objective}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#292F39] pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-[#F2C14E] print-accent">Required Skills</span>
                    <p className="mt-1 text-[#A5ACB8] print-text-muted">{project.requiredSkills.join(', ')}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#F2C14E] print-accent">Suggested Tech</span>
                    <p className="mt-1 text-[#A5ACB8] print-text-muted">{project.suggestedTech.join(', ')}</p>
                  </div>
                </div>

                <div className="mt-4 text-sm">
                  <p className="text-xs font-semibold text-[#F4F5F7] print-text-dark">Main Features</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#A5ACB8] print-text-muted">
                    {project.mainFeatures.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 text-sm">
                  <p className="text-xs font-semibold text-[#F4F5F7] print-text-dark">
                    Optional Advanced Features
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#A5ACB8] print-text-muted">
                    {project.optionalAdvanced.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 border-t border-[#292F39] pt-3 text-xs leading-relaxed text-[#FFD76A] print-accent">
                  <strong>Expected Outcome: </strong>
                  {project.expectedOutcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10–14. Guidance Grid */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Hackathons & Competitions
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {sem.hackathonGuidance}
            </p>
          </div>

          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Career Preparation
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {sem.careerPreparation.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Best Habits to Maintain
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {sem.bestHabits.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Mistakes to Avoid
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {sem.mistakesToAvoid.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Academic Preparation & Read-only End-of-Semester Checklist */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#141922] p-6">
            <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
              Academic Preparation
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {sem.academicPreparation.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="print-surface print-break-inside-avoid rounded-2xl border border-[#292F39] bg-[#10141A] p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark">
                End-of-Semester Achievement Checklist
              </h3>
            </div>
            <p className="mt-1 text-xs text-[#A5ACB8] print-text-muted">
              Self-review reference (not saved online — print or download to tick off on paper).
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4F5F7] print-text-dark">
              {sem.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prev / Next Semester Controls */}
        <div className="no-print flex items-center justify-between gap-4 border-t border-[#292F39] pt-6">
          {selectedSem > 1 ? (
            <button
              type="button"
              onClick={() => handleSelectSemester(selectedSem - 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#292F39] bg-[#141922] px-4 py-2 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/60 hover:text-[#FFD76A] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Semester {selectedSem - 1}</span>
            </button>
          ) : (
            <div />
          )}

          {selectedSem < 8 ? (
            <button
              type="button"
              onClick={() => handleSelectSemester(selectedSem + 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2C14E] px-5 py-2 text-sm font-semibold text-[#090B0F] transition-colors hover:bg-[#FFD76A] cursor-pointer"
            >
              <span>Semester {selectedSem + 1}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2C14E] px-5 py-2 text-sm font-semibold text-[#090B0F] transition-colors hover:bg-[#FFD76A] cursor-pointer"
            >
              <span>Explore Career Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
