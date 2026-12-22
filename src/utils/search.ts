import { SearchResult } from '../types';
import { SEMESTERS } from '../data/semesters';
import { SKILLS } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { RESOURCES } from '../data/resources';
import { CAREERS } from '../data/careers';
import { GLOSSARY } from '../data/glossary';
import { SURVIVAL_SECTIONS } from '../data/studentGuide';
import { SPECIALIZATIONS } from '../data/specializations';
import { OPPORTUNITIES } from '../data/opportunities';

export function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  for (const sem of SEMESTERS) {
    results.push({
      id: `sem-${sem.number}`,
      title: `Semester ${sem.number}: ${sem.title}`,
      section: 'roadmap',
      sectionLabel: '4-Year Roadmap',
      category: `Year ${sem.year} · ${sem.yearTheme}`,
      snippet: `${sem.tagline} ${sem.whatToLearn.slice(0, 3).join(', ')}.`,
      targetParam: sem.number,
    });
  }

  for (const skill of SKILLS) {
    results.push({
      id: `skill-${skill.id}`,
      title: skill.name,
      section: 'skills',
      sectionLabel: 'Skill Navigator',
      category: skill.category,
      snippet: `${skill.description} Recommended: ${skill.recommendedStage}.`,
      targetParam: skill.id,
    });
  }

  for (const spec of SPECIALIZATIONS) {
    results.push({
      id: `spec-${spec.id}`,
      title: spec.title,
      section: 'specializations',
      sectionLabel: 'Specialization Guide',
      category: 'Specialization',
      snippet: spec.summary,
      targetParam: spec.id,
    });
  }

  for (const proj of PROJECTS) {
    results.push({
      id: `proj-${proj.id}`,
      title: proj.title,
      section: 'projects',
      sectionLabel: 'Project Hub',
      category: `${proj.difficulty} · ${proj.category}`,
      snippet: proj.problemStatement,
      targetParam: proj.id,
    });
  }

  for (const res of RESOURCES) {
    results.push({
      id: `res-${res.id}`,
      title: res.title,
      section: 'resources',
      sectionLabel: 'Resource Library',
      category: `${res.provider} · ${res.type}`,
      snippet: res.explanation,
      targetParam: res.id,
    });
  }

  for (const career of CAREERS) {
    results.push({
      id: `career-${career.id}`,
      title: career.title,
      section: 'careers',
      sectionLabel: 'Career Guide',
      category: career.track,
      snippet: career.overview,
      targetParam: career.id,
    });
  }

  for (const opp of OPPORTUNITIES) {
    results.push({
      id: `opp-${opp.id}`,
      title: opp.title,
      section: 'opportunities',
      sectionLabel: 'Opportunities',
      category: 'Opportunity Guide',
      snippet: opp.summary,
      targetParam: opp.id,
    });
  }

  for (const term of GLOSSARY) {
    results.push({
      id: `gloss-${term.id}`,
      title: term.term,
      section: 'glossary',
      sectionLabel: 'Technical Glossary',
      category: term.category,
      snippet: term.simpleExplanation,
      targetParam: term.id,
    });
  }

  for (const sec of SURVIVAL_SECTIONS) {
    for (const item of sec.items) {
      results.push({
        id: `surv-${sec.id}-${item.title.slice(0, 10)}`,
        title: item.title,
        section: 'student-guide',
        sectionLabel: 'Student Survival Guide',
        category: sec.title,
        snippet: item.description,
        targetParam: sec.id,
      });
    }
  }

  return results;
}

export function searchHandbook(query: string, index: SearchResult[]): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);

  return index
    .map((item) => {
      const titleLower = item.title.toLowerCase();
      const catLower = item.category.toLowerCase();
      const snipLower = item.snippet.toLowerCase();
      const combined = `${titleLower} ${catLower} ${snipLower}`;

      if (!tokens.every((t) => combined.includes(t))) {
        return null;
      }

      let score = 0;
      if (titleLower === q) score += 100;
      else if (titleLower.startsWith(q)) score += 60;
      else if (titleLower.includes(q)) score += 40;
      if (catLower.includes(q)) score += 20;
      if (snipLower.includes(q)) score += 10;

      return { item, score };
    })
    .filter((entry): entry is { item: SearchResult; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 28)
    .map((entry) => entry.item);
}
