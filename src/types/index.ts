export type SectionId =
  | 'home'
  | 'roadmap'
  | 'skills'
  | 'specializations'
  | 'projects'
  | 'resources'
  | 'careers'
  | 'opportunities'
  | 'student-guide'
  | 'glossary';

export type AcademicYear = 1 | 2 | 3 | 4;

export interface SemesterSkill {
  name: string;
  priority: 'Essential' | 'Recommended' | 'Optional';
  whatItIs: string;
  whyItMatters: string;
  whyThisStage: string;
  topics: string[];
  prerequisites: string[];
  targetLevel: string;
}

export interface SemesterProject {
  title: string;
  problemStatement: string;
  objective: string;
  requiredSkills: string[];
  suggestedTech: string[];
  mainFeatures: string[];
  optionalAdvanced: string[];
  expectedOutcome: string;
}

export interface SemesterData {
  number: number;
  year: AcademicYear;
  yearTheme: string;
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  objectives: string[];
  whatToLearn: string[];
  programmingLanguages: {
    name: string;
    role: string;
    priority: 'Essential' | 'Optional';
  }[];
  technicalSkills: SemesterSkill[];
  toolsToExplore: {
    name: string;
    purpose: string;
  }[];
  recommendedPlatforms: {
    name: string;
    usage: string;
  }[];
  specificResources: {
    title: string;
    provider: string;
    type: string;
    note: string;
  }[];
  recommendedProjects: SemesterProject[];
  hackathonGuidance: string;
  careerPreparation: string[];
  bestHabits: string[];
  mistakesToAvoid: string[];
  academicPreparation: string[];
  checklist: string[];
}

export type SkillCategory =
  | 'Programming'
  | 'Computer Science Fundamentals'
  | 'Development'
  | 'Developer Tools'
  | 'Advanced Technical Areas';

export interface SkillEntry {
  id: string;
  name: string;
  category: SkillCategory;
  priority: 'Essential' | 'Recommended' | 'Specialization';
  description: string;
  importance: string;
  recommendedStage: string;
  prerequisites: string[];
  learningSequence: string[];
  practicalApplication: string;
  relatedSkills: string[];
}

export interface SkillTreeNode {
  id: string;
  label: string;
  stage: string;
  summary: string;
  prerequisites: string[];
  keyFocus: string[];
  skillRefId?: string;
}

export interface SkillTree {
  id: string;
  title: string;
  subtitle: string;
  nodes: SkillTreeNode[];
}

export interface SpecializationData {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  whatItInvolves: string;
  whoMightEnjoy: string;
  whyCoreMatters: string;
  foundationalSkills: {
    skill: string;
    role: string;
    priority: 'Essential' | 'Recommended';
  }[];
  learningSequence: string[];
  tools: string[];
  beginnerProjects: string[];
  intermediateProjects: string[];
  careerOpportunities: string[];
}

export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ProjectCategory =
  | 'Programming'
  | 'Web Development'
  | 'Mobile Development'
  | 'Database Systems'
  | 'AI & Machine Learning'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Cloud Computing'
  | 'Automation'
  | 'Networking'
  | 'Open Source'
  | 'Software Engineering';

export interface ProjectEntry {
  id: string;
  title: string;
  problemStatement: string;
  objective: string;
  difficulty: ProjectDifficulty;
  category: ProjectCategory;
  recommendedSemester: string;
  semesters: number[];
  mode: 'Individual' | 'Team' | 'Individual or Team';
  languages: string[];
  prerequisites: string[];
  techStack: string[];
  mainFeatures: string[];
  developmentStages: string[];
  optionalAdvanced: string[];
  learningOutcomes: string[];
}

export type ResourceType =
  | 'Academic Course'
  | 'OpenCourseWare'
  | 'Project Curriculum'
  | 'Documentation'
  | 'Short Practical Course'
  | 'Learning Path'
  | 'Practice Platform'
  | 'Book';

export interface ResourceEntry {
  id: string;
  title: string;
  provider: string;
  type: ResourceType;
  topics: string[];
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  explanation: string;
  note?: string;
  author?: string;
  edition?: string;
}

export type CareerTrack = 'Industry' | 'Higher Education & Research' | 'Independent & Alternative';

export interface CareerPath {
  id: string;
  title: string;
  track: CareerTrack;
  overview: string;
  whatItInvolves: string;
  essentialSkills: string[];
  foundations: string[];
  learningOrder: string[];
  relevantTools: string[];
  suggestedProjects: string[];
  preparation: string;
  nextSteps: string[];
}

export interface OpportunityGuide {
  id: string;
  title: string;
  summary: string;
  idealStage: string;
  steps: {
    heading: string;
    guidance: string;
    points: string[];
  }[];
  practicalChecklist: string[];
  commonPitfalls: string[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  category: string;
  simpleExplanation: string;
  technicalContext: string;
  example: string;
}

export interface SurvivalSection {
  id: string;
  title: string;
  subtitle: string;
  items: {
    title: string;
    description: string;
    actionable: string[];
  }[];
}

export interface QuickReferenceCard {
  id: string;
  title: string;
  subtitle: string;
  entries: {
    syntax: string;
    meaning: string;
  }[];
}

export interface SearchResult {
  id: string;
  title: string;
  section: SectionId;
  sectionLabel: string;
  category: string;
  snippet: string;
  targetParam?: string | number;
}
