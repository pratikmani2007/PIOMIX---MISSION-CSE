import { useEffect, useMemo, useState } from 'react';
import { SKILLS, SKILL_CATEGORIES, SKILL_TREES } from '../../data/skills';
import { SkillCategory, SkillEntry } from '../../types';
import { MetaLine, PageHeader } from '../../components/Cards/SharedUI';
import { SkillTreeView } from '../../components/SkillTree/SkillTreeView';
import { downloadSkillRoadmap } from '../../utils/print';

interface SkillsPageProps {
  initialTarget?: string;
}

export function SkillsPage({ initialTarget }: SkillsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  useEffect(() => {
    if (!initialTarget) return;
    if (SKILL_CATEGORIES.includes(initialTarget as SkillCategory)) {
      setSelectedCategory(initialTarget as SkillCategory);
    } else {
      const found = SKILLS.find((s) => s.id === initialTarget);
      if (found) {
        setSelectedCategory(found.category);
        setSelectedSkillId(found.id);
      }
    }
  }, [initialTarget]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const selectedSkill: SkillEntry =
    SKILLS.find((s) => s.id === selectedSkillId) ?? filteredSkills[0] ?? SKILLS[0];

  const handleInspectSkill = (skillId: string) => {
    const found = SKILLS.find((s) => s.id === skillId);
    if (!found) return;
    setSelectedCategory(found.category);
    setSelectedSkillId(found.id);
    const el = document.getElementById('skill-catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Skill Navigator"
        title="Understand How Technical Skills Connect"
        description="Explore programming languages, CS fundamentals, web engineering, developer tools, and advanced areas — including prerequisites, ideal semester stages, and clear learning sequences."
        onDownload={downloadSkillRoadmap}
        downloadLabel="Download Skill Map"
      />

      {/* Interactive Skill Trees */}
      <SkillTreeView trees={SKILL_TREES} onInspectSkill={handleInspectSkill} />

      {/* Category Filter & Skill Explorer */}
      <section id="skill-catalog-section" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#F4F5F7] sm:text-2xl print-text-dark">
              Skill Catalog ({filteredSkills.length})
            </h2>
            <p className="mt-1 text-sm text-[#A5ACB8] print-text-muted">
              Select any skill card to inspect prerequisites, importance, and recommended sequence.
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {(['All', ...SKILL_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                    : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Two-zone balanced layout: Skill cards + sticky detail inspector on desktop */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {filteredSkills.map((skill) => {
              const active = selectedSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`print-surface flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#F2C14E] bg-[#F2C14E]/10'
                      : 'border-[#292F39] bg-[#141922] hover:border-[#F2C14E]/50'
                  }`}
                >
                  <div>
                    <MetaLine items={[skill.priority, skill.recommendedStage]} />
                    <h3
                      className={`mt-1.5 text-base font-semibold print-text-dark ${
                        active ? 'text-[#FFD76A]' : 'text-[#F4F5F7]'
                      }`}
                    >
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5ACB8] print-text-muted">
                      {skill.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="print-surface rounded-2xl border border-[#292F39] bg-[#10141A] p-6 lg:sticky lg:top-24 lg:col-span-5">
            <MetaLine items={[selectedSkill.category, selectedSkill.priority]} />
            <h3 className="mt-2 text-2xl font-semibold text-[#F4F5F7] print-text-dark">
              {selectedSkill.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {selectedSkill.description}
            </p>

            <div className="mt-5 space-y-4 border-t border-[#292F39] pt-5 text-sm">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                  Why it matters
                </h4>
                <p className="mt-1 text-[#A5ACB8] print-text-dark">{selectedSkill.importance}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                  Recommended learning stage
                </h4>
                <p className="mt-1 text-[#F4F5F7] print-text-dark">{selectedSkill.recommendedStage}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                  Prerequisites
                </h4>
                <p className="mt-1 text-[#A5ACB8] print-text-dark">
                  {selectedSkill.prerequisites.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                  Suggested learning sequence
                </h4>
                <ol className="mt-1.5 space-y-1.5 text-[#A5ACB8] print-text-dark">
                  {selectedSkill.learningSequence.map((step, i) => (
                    <li key={step} className="tabular-nums">
                      {i + 1}. {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                  Practical application
                </h4>
                <p className="mt-1 text-[#A5ACB8] print-text-dark">
                  {selectedSkill.practicalApplication}
                </p>
              </div>

              {selectedSkill.relatedSkills.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
                    Related skills
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedSkill.relatedSkills.map((relId) => {
                      const rel = SKILLS.find((s) => s.id === relId);
                      if (!rel) return null;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => handleInspectSkill(rel.id)}
                          className="rounded-lg border border-[#292F39] bg-[#141922] px-2.5 py-1 text-xs font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/60 hover:text-[#FFD76A] cursor-pointer"
                        >
                          {rel.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
