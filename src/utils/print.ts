import { ProjectEntry, SemesterData } from '../types';
import { SEMESTERS } from '../data/semesters';
import { SKILLS } from '../data/skills';
import { SURVIVAL_SECTIONS, QUICK_REFERENCES } from '../data/studentGuide';

function triggerDownload(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function printCurrentView() {
  window.print();
}

export function downloadSemesterGuide(semester: SemesterData) {
  const lines: string[] = [
    `PIOMIX – MISSION CSE | Semester ${semester.number}: ${semester.title}`,
    `Year ${semester.year} — ${semester.yearTheme}`,
    `----------------------------------------------------------------`,
    '',
    `OVERVIEW`,
    semester.overview,
    '',
    `MAIN OBJECTIVES`,
    ...semester.objectives.map((o) => `- ${o}`),
    '',
    `WHAT TO LEARN`,
    ...semester.whatToLearn.map((w) => `- ${w}`),
    '',
    `PROGRAMMING LANGUAGES`,
    ...semester.programmingLanguages.map((l) => `- ${l.name} (${l.priority}): ${l.role}`),
    '',
    `TECHNICAL SKILLS`,
    ...semester.technicalSkills.flatMap((s) => [
      `* ${s.name} [${s.priority}]`,
      `  What it is: ${s.whatItIs}`,
      `  Why it matters: ${s.whyItMatters}`,
      `  Why this stage: ${s.whyThisStage}`,
      `  Prerequisites: ${s.prerequisites.join(', ')}`,
      `  Target level: ${s.targetLevel}`,
      '',
    ]),
    `RECOMMENDED PROJECTS`,
    ...semester.recommendedProjects.flatMap((p) => [
      `* ${p.title}`,
      `  Problem: ${p.problemStatement}`,
      `  Objective: ${p.objective}`,
      `  Tech: ${p.suggestedTech.join(', ')}`,
      `  Features: ${p.mainFeatures.join('; ')}`,
      `  Outcome: ${p.expectedOutcome}`,
      '',
    ]),
    `CAREER PREPARATION`,
    ...semester.careerPreparation.map((c) => `- ${c}`),
    '',
    `BEST HABITS`,
    ...semester.bestHabits.map((h) => `- ${h}`),
    '',
    `MISTAKES TO AVOID`,
    ...semester.mistakesToAvoid.map((m) => `- ${m}`),
    '',
    `END-OF-SEMESTER CHECKLIST`,
    ...semester.checklist.map((c) => `[ ] ${c}`),
    '',
    `DISCLAIMER: This guide is independent educational guidance and does not replace official university syllabi or examination regulations.`,
  ];

  triggerDownload(`piomix-mission-cse-semester-${semester.number}.txt`, lines.join('\n'));
}

export function downloadFourYearSummary() {
  const lines: string[] = [
    `PIOMIX – MISSION CSE | Four-Year B.Tech CSE Roadmap Summary`,
    `"Your four-year direction, one semester at a time."`,
    `================================================================`,
    '',
    ...SEMESTERS.flatMap((sem) => [
      `YEAR ${sem.year} · SEMESTER ${sem.number}: ${sem.title}`,
      sem.tagline,
      `Key Focus: ${sem.whatToLearn.slice(0, 4).join(' | ')}`,
      `Sample Projects: ${sem.recommendedProjects.map((p) => p.title).join(', ')}`,
      `Checklist Highlights:`,
      ...sem.checklist.map((item) => `  [ ] ${item}`),
      '',
    ]),
    `NOTE: Always prioritize your university's official syllabus, credits, and exam regulations.`,
  ];

  triggerDownload('piomix-mission-cse-4-year-roadmap.txt', lines.join('\n'));
}

export function downloadSkillRoadmap() {
  const lines: string[] = [
    `PIOMIX – MISSION CSE | Skill Roadmap Reference`,
    `================================================================`,
    '',
    ...SKILLS.flatMap((s) => [
      `${s.name} — ${s.category} (${s.priority})`,
      `Stage: ${s.recommendedStage}`,
      `Summary: ${s.description}`,
      `Sequence: ${s.learningSequence.join(' -> ')}`,
      '',
    ]),
  ];

  triggerDownload('piomix-mission-cse-skill-roadmap.txt', lines.join('\n'));
}

export function downloadProjectPlanningGuide(project?: ProjectEntry) {
  const header = project
    ? [
        `PIOMIX – MISSION CSE | Project Planning Sheet: ${project.title}`,
        `Difficulty: ${project.difficulty} · Category: ${project.category} · Stage: ${project.recommendedSemester}`,
        `================================================================`,
        '',
        `PROBLEM STATEMENT: ${project.problemStatement}`,
        `OBJECTIVE: ${project.objective}`,
        `PREREQUISITES: ${project.prerequisites.join(', ')}`,
        `SUGGESTED STACK: ${project.techStack.join(', ')}`,
        '',
        `MAIN FEATURES:`,
        ...project.mainFeatures.map((f) => `- ${f}`),
        '',
        `DEVELOPMENT STAGES:`,
        ...project.developmentStages.map((s, i) => `${i + 1}. ${s}`),
        '',
        `OPTIONAL ADVANCED FEATURES:`,
        ...project.optionalAdvanced.map((f) => `- ${f}`),
        '',
        `LEARNING OUTCOMES:`,
        ...project.learningOutcomes.map((o) => `- ${o}`),
        '',
      ]
    : [
        `PIOMIX – MISSION CSE | Project Planning Guide`,
        `================================================================`,
        '',
        `1. Define one clear, verifiable problem before choosing frameworks.`,
        `2. Scope Version 1 down to one reliable end-to-end user flow.`,
        `3. List required prerequisites and identify the single riskiest assumption first.`,
        `4. Design data structures / schema on paper before writing UI code.`,
        `5. Work on a Git branch with meaningful commits and a clean README.`,
        `6. Add basic tests or edge-case checks (empty, duplicate, invalid inputs).`,
        `7. Document setup steps, limitations, and what you would improve next.`,
        '',
      ];

  triggerDownload(
    project ? `piomix-project-${project.id}.txt` : 'piomix-project-planning-guide.txt',
    header.join('\n')
  );
}

export function downloadAcademicGuide() {
  const lines: string[] = [
    `PIOMIX – MISSION CSE | Academic Preparation & Quick Reference`,
    `================================================================`,
    '',
    ...SURVIVAL_SECTIONS.flatMap((sec) => [
      sec.title.toUpperCase(),
      sec.subtitle,
      '',
      ...sec.items.flatMap((item) => [
        `* ${item.title}`,
        `  ${item.description}`,
        ...item.actionable.map((a) => `  - ${a}`),
        '',
      ]),
    ]),
    `QUICK REFERENCE SHEETS`,
    `----------------------------------------------------------------`,
    ...QUICK_REFERENCES.flatMap((ref) => [
      `${ref.title}`,
      ...ref.entries.map((e) => `  ${e.syntax} — ${e.meaning}`),
      '',
    ]),
    `NOTE: Always follow your university's official examination regulations and academic syllabus.`,
  ];

  triggerDownload('piomix-academic-survival-guide.txt', lines.join('\n'));
}
