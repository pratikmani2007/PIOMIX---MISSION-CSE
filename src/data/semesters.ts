import { SemesterData } from '../types';
import { SEMESTERS_YEAR_1_2 } from './semestersYear12';
import { SEMESTERS_YEAR_3_4 } from './semestersYear34';

export const SEMESTERS: SemesterData[] = [...SEMESTERS_YEAR_1_2, ...SEMESTERS_YEAR_3_4];

export const YEAR_GROUPS = [
  {
    year: 1 as const,
    label: 'Year 1',
    theme: 'Foundation Building',
    summary: 'Logic, programming fluency, OOP depth, and steady academic habits.',
    semesters: [1, 2],
  },
  {
    year: 2 as const,
    label: 'Year 2',
    theme: 'Technical Development',
    summary: 'DSA, databases, operating systems, networks, and full client-server apps.',
    semesters: [3, 4],
  },
  {
    year: 3 as const,
    label: 'Year 3',
    theme: 'Practical Application',
    summary: 'Theory, specialization testing, substantial projects, open source, and internships.',
    semesters: [5, 6],
  },
  {
    year: 4 as const,
    label: 'Year 4',
    theme: 'Professional Preparation',
    summary: 'Capstone rigor, interviews, higher studies, and confident career transition.',
    semesters: [7, 8],
  },
];
