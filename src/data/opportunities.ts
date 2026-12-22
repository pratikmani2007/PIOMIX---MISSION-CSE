import { OpportunityGuide } from '../types';

export const OPPORTUNITIES: OpportunityGuide[] = [
  {
    id: 'hackathons',
    title: 'Hackathons',
    summary: 'Time-boxed collaborative events where small teams turn a clear problem statement into a working prototype.',
    idealStage: 'Start exploring in Semester 1–2; compete actively in Semesters 3–6.',
    steps: [
      {
        heading: 'Understand the Formats',
        guidance: 'Pick events suited to your current semester rather than burning out on every flyer you see.',
        points: [
          'Intra-college events: best safe environment for first-timers to learn pacing and demos.',
          'National student hackathons: deeper problem statements spanning public infrastructure, health, education, and sustainability.',
          'Domain-themed hackathons: focused on cybersecurity, open source, hardware/IoT, or accessible web engineering.',
        ],
      },
      {
        heading: 'Form Balanced Teams & Scope Tightly',
        guidance: 'Winning prototypes almost always do one thing reliably instead of five things brokenly.',
        points: [
          'Combine complementary strengths: UI/frontend, core logic/API/data, problem framing & pitching.',
          'Spend the first 90 minutes defining the exact core demo flow and cutting nice-to-have extras.',
          'Freeze new features at least 2 hours before judging so you can test and rehearse calmly.',
        ],
      },
      {
        heading: 'Present Honestly & Follow Up',
        guidance: 'Judges respect clarity about what works live versus what is planned next.',
        points: [
          'Lead with the real problem, show the live working prototype immediately, then briefly explain architecture.',
          'Keep a short screen recording ready in case venue Wi-Fi drops during your slot.',
          'After the event, tidy the repository README and turn promising prototypes into full portfolio projects.',
        ],
      },
    ],
    practicalChecklist: [
      'Git repository set up before coding starts',
      'One complete end-to-end user flow prioritized',
      'Clear role split across teammates',
      'Honest slides focused on problem, demo, and next steps',
    ],
    commonPitfalls: [
      'Spending 8 hours on authentication screens before building the actual core feature',
      'Over-claiming features that are mocked or incomplete',
      'Skipping sleep completely and breaking working code in the final hour',
    ],
  },
  {
    id: 'internships',
    title: 'Internships',
    summary: 'Real workplace or lab exposure where you learn team standards, debugging, and shipping under mentorship.',
    idealStage: 'Prepare foundations in Year 2; apply seriously across Semesters 5–7.',
    steps: [
      {
        heading: 'Build Proof Before Applying',
        guidance: 'Resumes are stronger when backed by two honest, well-documented projects you built yourself.',
        points: [
          'Keep your resume to one clean, readable page with clear bullet points stating problem, tools, and what you personally built.',
          'Make sure every GitHub repository linked on your resume has setup instructions and zero broken junk files.',
          'Ensure DSA basics and core CS subjects (OS, DBMS, Networks) stay warm ahead of coding assessments.',
        ],
      },
      {
        heading: 'Structured Application Strategy',
        guidance: 'Do not rely on a single placement notice — combine channels steadily.',
        points: [
          'Campus internship drives and faculty-linked research internships.',
          'Direct company career pages and respectful, concise outreach to alumni working in relevant teams.',
          'Keep your own local spreadsheet/note of dates, role focus, and assessment follow-ups.',
        ],
      },
      {
        heading: 'Internship Etiquette',
        guidance: 'How you work often matters as much as what you already know.',
        points: [
          'Ask clear questions after spending 20–30 minutes investigating: share what you tried and exact error text.',
          'Keep pull requests small, readable, and tested.',
          'Seek written midpoint feedback so you can adjust early.',
        ],
      },
    ],
    practicalChecklist: [
      'One-page honest technical resume reviewed by a peer or mentor',
      '2–3 strong projects explainable deeply in 10 minutes',
      'Consistent weekly DSA & core CS revision',
      'Polite, tailored outreach notes instead of generic copy-paste messages',
    ],
    commonPitfalls: [
      'Waiting until Semester 6 ends to write your first resume',
      'Listing skills you cannot explain under gentle follow-up questions',
      'Applying blindly without reading what the team actually builds',
    ],
  },
  {
    id: 'open-source',
    title: 'Open Source',
    summary: 'Contributing code, tests, bug reports, or documentation to publicly accessible collaborative software.',
    idealStage: 'Learn Git basics in Year 1–2; make focused contributions in Semesters 4–7.',
    steps: [
      {
        heading: 'Start With Reading, Not Rewriting',
        guidance: 'Healthy contributions respect existing repository style and solve real open issues.',
        points: [
          'Read README.md, CONTRIBUTING.md, and recent merged pull requests before touching code.',
          'Run the project and test suite locally so you can reproduce an issue cleanly.',
          'Start with documentation clarifications, unit tests, or well-labeled beginner issues.',
        ],
      },
      {
        heading: 'Submit Clear Pull Requests',
        guidance: 'Maintainers review dozens of PRs voluntarily — clarity helps yours move smoothly.',
        points: [
          'Keep each PR focused on a single issue rather than mixing unrelated formatting edits.',
          'Explain what changed, why, and exactly how you verified it.',
          'Respond calmly and appreciatively to review comments.',
        ],
      },
    ],
    practicalChecklist: [
      'Comfortable with forks, branches, rebasing/syncing, and PRs',
      'Read CONTRIBUTING guidelines before coding',
      'Minimal focused patch tested locally',
      'Clear communication with zero impatience toward maintainers',
    ],
    commonPitfalls: [
      'Submitting typo-spam PRs just to chase contribution graph streaks',
      'Opening massive unrequested rewrites without discussing in an issue first',
      'Giving up on the first minor review correction',
    ],
  },
  {
    id: 'competitive-programming',
    title: 'Competitive Programming',
    summary: 'Timed algorithmic problem-solving that builds sharp edge-case reasoning and mathematical stamina.',
    idealStage: 'Optional exploration from Semester 2; peak comfort in Semesters 3–6.',
    steps: [
      {
        heading: 'Build a Sustainable Practice Rhythm',
        guidance: 'Solving and truly understanding fewer problems outperforms memorizing editorials.',
        points: [
          'Pick one primary platform to track progress calmly (e.g. CodeChef, Codeforces, or LeetCode).',
          'Attempt problems slightly above your comfort zone — struggle constructively for 20–30 minutes before reading hints.',
          'Always upsolve at least one problem you missed right after a contest.',
        ],
      },
      {
        heading: 'Maintain Balance With Engineering',
        guidance: 'Contests train speed and logic; projects and core CS teach software architecture.',
        points: [
          'Pair weekly contest practice with real building so your GitHub stays meaningful too.',
          'Ignore rating anxiety — treat ratings as noisy feedback across months, not personal worth.',
        ],
      },
    ],
    practicalChecklist: [
      'One clean primary language chosen (often C++, Java, or Python)',
      'Edge-case checklist tested before submitting (n=0, n=1, duplicates, overflow)',
      'Short personal log of new algorithmic observations',
    ],
    commonPitfalls: [
      'Reading solutions within 3 minutes and assuming you learned the technique',
      'Neglecting DBMS, OS, projects, and semester exams solely for contest ratings',
      'Comparing daily rating swings with full-time competitive programmers',
    ],
  },
  {
    id: 'research',
    title: 'Undergraduate Research',
    summary: 'Exploring open technical problems with rigor, experimentation, and academic mentorship.',
    idealStage: 'Read introductory papers in Year 2–3; pursue mentored work in Semesters 5–8.',
    steps: [
      {
        heading: 'Learn to Read Technical Papers Calmly',
        guidance: 'Do not read every paper word-by-word from page 1 on the first pass.',
        points: [
          'First pass: Abstract, Introduction, Figures, and Conclusion to grasp the core claim.',
          'Second pass: Methodology, baselines, datasets, and limitations.',
          'Write a 5-line summary in your own words noting what remains unproven.',
        ],
      },
      {
        heading: 'Connect Respectfully With Mentors',
        guidance: 'Faculty respond well to prepared, curious students who read their lab’s recent work.',
        points: [
          'Read 1–2 recent abstracts from a professor’s area before emailing or visiting office hours.',
          'Bring a concrete small skill (Python scripts, reproducible plots, dataset cleaning) you can contribute immediately.',
          'Document every experiment seed, dataset version, and negative result honestly.',
        ],
      },
    ],
    practicalChecklist: [
      'Notebook logging assumptions, seeds, and negative results',
      'Honest comparison against simple baseline methods',
      'Clear written draft reviewed iteratively with advisor',
    ],
    commonPitfalls: [
      'Rushing low-quality papers just to inflate a resume line',
      'Reporting only cherry-picked best runs while hiding failures',
      'Sending vague mass emails asking professors to "give me any research topic"',
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    summary: 'Solving real, painful everyday problems by validating demand early and shipping tiny useful products.',
    idealStage: 'Observe problems anytime; test lightweight MVPs in Semesters 5–8.',
    steps: [
      {
        heading: 'Validate Before Building',
        guidance: 'Most student startups fail not because of bad code, but because nobody urgently needed the product.',
        points: [
          'Talk directly to 10–15 people experiencing the frustration — ask about past behavior, not hypothetical praise.',
          'Build the smallest possible MVP that delivers core value manually or simply.',
          'Measure genuine repeat usage rather than polite likes from friends.',
        ],
      },
      {
        heading: 'Collaborate & Communicate Simply',
        guidance: 'Clear division of ownership and honest feedback keep early teams healthy.',
        points: [
          'Partner with peers who complement your strengths and share realistic time expectations.',
          'Write clear one-page problem summaries instead of bloated hype decks.',
          'Protect academics and personal savings while testing early assumptions.',
        ],
      },
    ],
    practicalChecklist: [
      'Specific user group and painful recurring problem defined clearly',
      'Conversations held with real potential users before heavy coding',
      'Small MVP shipped and tested with real feedback loops',
    ],
    commonPitfalls: [
      'Spending six months polishing a logo and complex backend with zero real users',
      'Avoiding uncomfortable honest feedback from non-friends',
      'Quitting core academic fundamentals prematurely without validation',
    ],
  },
];
