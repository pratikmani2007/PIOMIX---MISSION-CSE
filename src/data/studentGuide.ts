import { QuickReferenceCard, SurvivalSection } from '../types';

export const SURVIVAL_SECTIONS: SurvivalSection[] = [
  {
    id: 'academic-management',
    title: 'Academic Management',
    subtitle: 'Protect your degree foundation calmly without letting semester exams ambush your technical growth.',
    items: [
      {
        title: 'Treat University Subjects as Core Assets',
        description: 'Subjects like DSA, DBMS, OS, Computer Networks, Discrete Math, and Architecture are not obstacles to tech careers — they are the exact syllabus tested in interviews and GATE.',
        actionable: [
          'Read your official university syllabus at the start of every semester to confirm credits, electives, and lab rubrics.',
          'Always follow your institution’s specific examination regulations and attendance policies.',
          'Keep one clean notebook summarizing diagrams and key definitions per core subject.',
        ],
      },
      {
        title: 'Steady Internal Marks & Practicals',
        description: 'Strong internal assessments, quizzes, and lab records create massive breathing room before final theory exams.',
        actionable: [
          'Finish lab programs and documentation during or right after each lab week.',
          'Prepare short explanations for your own lab code so viva questions feel conversational.',
          'Submit assignments cleanly on time rather than trading internal marks for late panic.',
        ],
      },
      {
        title: 'CGPA & Backlog Prevention',
        description: 'You do not need perfection, but protecting a clean, backlog-free academic record keeps campus eligibility, higher studies, and scholarships open.',
        actionable: [
          'Switch focus to structured exam revision 2–3 weeks before mid-semesters and finals.',
          'Practice previous-year university question papers and handwritten code/diagrams.',
          'If a subject feels shaky, seek help from faculty or classmates three weeks before the exam — not the night before.',
        ],
      },
    ],
  },
  {
    id: 'technical-habits',
    title: 'Technical Habits',
    subtitle: 'Small weekly engineering disciplines that compound quietly across eight semesters.',
    items: [
      {
        title: 'Consistent Practice Over Marathon Cramming',
        description: 'Five focused 45-minute coding sessions build deeper intuition than one exhausted 6-hour Sunday binge.',
        actionable: [
          'Pick a predictable daily or alternate-day slot around your college timetable.',
          'Build small finished programs regularly instead of chasing massive unfinished ideas.',
        ],
      },
      {
        title: 'Read Documentation & Debug Independently',
        description: 'Tutorials teach syntax gently; reading official docs and error messages teaches true engineering autonomy.',
        actionable: [
          'Always read the exact error line and file path before searching the web.',
          'Inspect variable values with print checks or editor breakpoints to test assumptions.',
          'Practice looking up standard library usage inside official documentation first.',
        ],
      },
      {
        title: 'Maintain Clean Repositories & Technical Notes',
        description: 'Future-you forgets why a bug happened three weeks later. Clear notes and tidy Git history make revision effortless.',
        actionable: [
          'Add a crisp README explaining the problem, setup steps, and key design choices in every project.',
          'Write clean variable/function names — code is read far more often than written.',
          'Log tricky concepts and interview lessons concisely in your own words.',
        ],
      },
    ],
  },
  {
    id: 'personal-development',
    title: 'Personal Development',
    subtitle: 'Engineering is a human craft powered by clarity, teamwork, patience, and steady energy.',
    items: [
      {
        title: 'Communication, Presentations & Teamwork',
        description: 'Explaining a simple solution clearly to a teammate, professor, or interviewer multiplies the value of your technical skill.',
        actionable: [
          'Volunteer to explain one module during group project demos and lab vivas.',
          'Practice summarizing technical ideas in plain English without hiding behind buzzwords.',
          'Give respectful credit to teammates and communicate delays early.',
        ],
      },
      {
        title: 'Time Management & Healthy Routines',
        description: 'Late-night caffeine sprints erode memory, mood, and focus faster than most students realize.',
        actionable: [
          'Protect regular sleep — consolidation of coding logic and exam recall happens during rest.',
          'Separate study hours from genuine guilt-free rest with friends, sports, or hobbies.',
          'Use simple daily priorities (1 academic task + 1 technical task) rather than 20-item checklists.',
        ],
      },
      {
        title: 'Genuine Networking & Mentorship',
        description: 'Relationships with curious classmates, helpful seniors, and approachable faculty often matter more than cold online connections.',
        actionable: [
          'Join one active technical club or study circle where people actually build things.',
          'Ask specific, thoughtful questions when reaching out to seniors.',
          'Share what you know freely with juniors — teaching exposes gaps in your own understanding.',
        ],
      },
    ],
  },
  {
    id: 'common-mistakes',
    title: 'Common Student Mistakes',
    subtitle: 'Honest, non-judgmental pitfalls almost every B.Tech student encounters — spot them early.',
    items: [
      {
        title: 'Learning Too Many Languages Simultaneously',
        description: 'Syntax-hopping creates the illusion of progress while resetting problem-solving depth every month. Master one core language deeply first.',
        actionable: ['Commit to one main language per stage; new languages become easy once core concepts stick.'],
      },
      {
        title: 'Collecting Certificates Without Practical Skills',
        description: 'Ten attendance PDFs rarely substitute for one clean, original project you can run, explain, and defend line by line.',
        actionable: ['For every course you complete, build at least one tiny unguided variation of your own.'],
      },
      {
        title: 'Copying Projects Without Understanding Them',
        description: 'Cloned code feels convenient for deadlines, yet quickly falls apart during vivas, internships, and technical interviews.',
        actionable: ['Scale projects smaller so you can genuinely build and explain every single file yourself.'],
      },
      {
        title: 'Ignoring DSA or Neglecting Academics',
        description: 'Both extremes hurt: strong projects without DSA can stall interviews, while strong DSA with failing grades or backlogs blocks eligibility.',
        actionable: ['Keep a calm dual track: steady GPA maintenance + consistent weekly DSA & building.'],
      },
      {
        title: 'Starting Projects Without Finishing Them',
        description: 'Half-built apps never teach testing, polish, deployment, or documentation — the hardest and most valuable engineering lessons.',
        actionable: ['Define a tiny "Version 1" scope before coding and celebrate finishing it cleanly.'],
      },
      {
        title: 'Constantly Comparing Progress With Others',
        description: 'Every student arrives with different prior schooling, hardware access, and responsibilities. Social media highlights hide messy drafts.',
        actionable: ['Compare yourself only against who you were at the start of last semester.'],
      },
      {
        title: 'Depending Entirely on Tutorial Videos',
        description: 'Passive watching feels effortless ("tutorial purgatory") until you open a blank editor and freeze.',
        actionable: ['Follow a 30/70 rule: spend 30% of study time reading/watching and 70% building or solving.'],
      },
      {
        title: 'Ignoring Communication or Waiting Until Final Year',
        description: 'Technical depth shines brightest when paired with steady communication habits built early instead of frantic final-year rushing.',
        actionable: ['Start small speaking, writing, and interview reflection habits in Year 2.'],
      },
    ],
  },
];

export const QUICK_REFERENCES: QuickReferenceCard[] = [
  {
    id: 'git-ref',
    title: 'Common Git Commands',
    subtitle: 'Daily snapshot, branching, and collaboration workflow.',
    entries: [
      { syntax: 'git status', meaning: 'Inspect modified, staged, and untracked files.' },
      { syntax: 'git add .', meaning: 'Stage current changes for the next commit snapshot.' },
      { syntax: 'git commit -m "msg"', meaning: 'Save staged snapshot with a concise descriptive message.' },
      { syntax: 'git checkout -b feat', meaning: 'Create and switch to a new working branch.' },
      { syntax: 'git pull --rebase', meaning: 'Fetch and replay local commits cleanly onto latest remote.' },
      { syntax: 'git log --oneline -n 10', meaning: 'View compact summary of the last ten commits.' },
    ],
  },
  {
    id: 'complexity-ref',
    title: 'DSA Complexity Basics',
    subtitle: 'Order of growth as input size n expands.',
    entries: [
      { syntax: 'O(1)', meaning: 'Constant time — array index access, hash map lookup (avg).' },
      { syntax: 'O(log n)', meaning: 'Logarithmic — binary search, balanced BST operations.' },
      { syntax: 'O(n)', meaning: 'Linear — single loop scan, BFS/DFS over V+E.' },
      { syntax: 'O(n log n)', meaning: 'Linearithmic — merge sort, heap sort, typical sorting.' },
      { syntax: 'O(n²)', meaning: 'Quadratic — nested loops, bubble/insertion/selection sort.' },
      { syntax: 'O(2ⁿ)', meaning: 'Exponential — unmemoized recursive subsets/decisions.' },
    ],
  },
  {
    id: 'sql-ref',
    title: 'SQL Fundamentals',
    subtitle: 'Core declarative query clauses in logical practice.',
    entries: [
      { syntax: 'SELECT col FROM tbl', meaning: 'Choose specific columns to return from a table.' },
      { syntax: 'WHERE cond', meaning: 'Filter individual rows before grouping occurs.' },
      { syntax: 'JOIN t2 ON a = b', meaning: 'Combine related rows across tables using matching keys.' },
      { syntax: 'GROUP BY col', meaning: 'Aggregate rows Sharing values (COUNT, SUM, AVG).' },
      { syntax: 'HAVING cond', meaning: 'Filter grouped aggregate results after GROUP BY.' },
      { syntax: 'ORDER BY col DESC', meaning: 'Sort final output ascending (ASC) or descending (DESC).' },
    ],
  },
  {
    id: 'linux-ref',
    title: 'Linux & CLI Essentials',
    subtitle: 'Fast navigation, inspection, and searching.',
    entries: [
      { syntax: 'pwd / ls -la', meaning: 'Print current directory / list all files with permissions.' },
      { syntax: 'cd path / mkdir dir', meaning: 'Change folder / create a new directory.' },
      { syntax: 'grep -rn "text" .', meaning: 'Search recursively for text showing line numbers.' },
      { syntax: 'cat file | less', meaning: 'Page cleanly through long text or log files.' },
      { syntax: 'chmod +x script.sh', meaning: 'Grant execute permission on a shell script.' },
      { syntax: 'ps aux | grep name', meaning: 'Inspect running processes matching a name.' },
    ],
  },
  {
    id: 'prog-ref',
    title: 'Core Programming Concepts',
    subtitle: 'Mental checks before shipping any program.',
    entries: [
      { syntax: 'Pure function', meaning: 'Same inputs always produce same output without hidden side effects.' },
      { syntax: 'Base case', meaning: 'Stopping condition guaranteeing recursive functions terminate.' },
      { syntax: 'Boundary check', meaning: 'Verify empty list, length 1, duplicates, max/min values.' },
      { syntax: 'Early return', meaning: 'Exit invalid cases cleanly at the top to reduce nesting.' },
      { syntax: 'Encapsulation', meaning: 'Keep internal state private and expose safe operations.' },
      { syntax: 'Parameterized query', meaning: 'Separate SQL command text from user values to block injection.' },
    ],
  },
  {
    id: 'web-ref',
    title: 'HTTP & Development Terms',
    subtitle: 'Common status codes and architecture cues.',
    entries: [
      { syntax: '200 / 201', meaning: 'Request succeeded / new resource created.' },
      { syntax: '400 / 401 / 403', meaning: 'Invalid input / unauthenticated / forbidden access.' },
      { syntax: '404 / 429', meaning: 'Resource not found / too many requests (rate limit).' },
      { syntax: '500', meaning: 'Unexpected server error — check backend logs safely.' },
      { syntax: 'JSON', meaning: 'Lightweight text format exchanging structured key-value data.' },
      { syntax: 'ENV variable', meaning: 'Config value kept outside source code (never commit secrets).' },
    ],
  },
];
