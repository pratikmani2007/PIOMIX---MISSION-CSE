import { ArrowRight, Compass, Layers, FolderGit2, Briefcase, Trophy, BookMarked } from 'lucide-react';
import { SectionId } from '../../types';
import { SEMESTERS, YEAR_GROUPS } from '../../data/semesters';
import { SKILL_CATEGORIES } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { CAREERS } from '../../data/careers';
import { OPPORTUNITIES } from '../../data/opportunities';
import { MetaLine } from '../../components/Cards/SharedUI';

interface HomePageProps {
  onNavigate: (section: SectionId, targetParam?: string | number) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProjects = PROJECTS.filter((p) =>
    ['algo-visualizer', 'campus-notice-portal', 'ml-spam-baseline'].includes(p.id)
  );
  const featuredCareers = CAREERS.filter((c) =>
    ['sde', 'fullstack', 'aiml-eng', 'gate-mtech'].includes(c.id)
  );

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-10 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#F2C14E]">
              Your four-year direction, one semester at a time.
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#F4F5F7] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              PIOMIX <span className="text-[#F2C14E]">–</span> MISSION CSE
            </h1>
            <p className="mt-4 text-xl font-medium text-[#F4F5F7]/90 sm:text-2xl">
              Navigate Your Four Years. Build Your Future.
            </p>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#A5ACB8]">
              A structured engineering companion for B.Tech CSE students. Explore semester-wise
              roadmaps, essential technical skills, practical projects, career pathways and
              everything you need to make your engineering journey meaningful.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('roadmap', 1)}
                className="gold-glow-subtle inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#F2C14E] px-6 py-3 text-sm font-semibold text-[#090B0F] transition-colors hover:bg-[#FFD76A] whitespace-nowrap cursor-pointer"
              >
                <span>Explore the Roadmap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#292F39] bg-[#141922] px-6 py-3 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/60 hover:text-[#FFD76A] whitespace-nowrap cursor-pointer"
              >
                <span>Discover Your Career Path</span>
              </button>
            </div>
          </div>

          {/* Crisp architectural 4-Year Path visual (inline SVG, zero external assets) */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#292F39] bg-[#10141A] p-6 sm:p-7">
              <div>
                <p className="text-xs font-medium text-[#F2C14E]">Four-Year Foundation Map</p>
                <h2 className="mt-1.5 text-lg font-semibold text-[#F4F5F7]">
                  One connected path across eight semesters
                </h2>
              </div>

              <svg
                viewBox="0 0 360 220"
                className="my-5 h-auto w-full"
                role="img"
                aria-label="Diagram connecting Year 1 Foundations, Year 2 Technical Development, Year 3 Practical Application, and Year 4 Professional Preparation"
              >
                {/* Connecting curve */}
                <path
                  d="M 38 176 C 100 176, 85 130, 134 130 S 175 84, 226 84 S 270 42, 322 42"
                  fill="none"
                  stroke="#F2C14E"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 38 176 L 322 176"
                  stroke="#292F39"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Year 1 */}
                <circle cx="38" cy="176" r="10" fill="#141922" stroke="#F2C14E" strokeWidth="2" />
                <circle cx="38" cy="176" r="3.5" fill="#F2C14E" />
                <text x="38" y="203" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontWeight="600">
                  Year 1
                </text>
                <text x="38" y="154" textAnchor="middle" fill="#A5ACB8" fontSize="10">
                  Logic & OOP
                </text>

                {/* Year 2 */}
                <circle cx="134" cy="130" r="10" fill="#141922" stroke="#F2C14E" strokeWidth="2" />
                <circle cx="134" cy="130" r="3.5" fill="#F2C14E" />
                <text x="134" y="203" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontWeight="600">
                  Year 2
                </text>
                <text x="134" y="108" textAnchor="middle" fill="#A5ACB8" fontSize="10">
                  DSA & Systems
                </text>

                {/* Year 3 */}
                <circle cx="226" cy="84" r="10" fill="#141922" stroke="#F2C14E" strokeWidth="2" />
                <circle cx="226" cy="84" r="3.5" fill="#F2C14E" />
                <text x="226" y="203" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontWeight="600">
                  Year 3
                </text>
                <text x="226" y="62" textAnchor="middle" fill="#A5ACB8" fontSize="10">
                  Build & Intern
                </text>

                {/* Year 4 */}
                <circle cx="322" cy="42" r="12" fill="#F2C14E" fillOpacity="0.18" stroke="#FFD76A" strokeWidth="2" />
                <circle cx="322" cy="42" r="4" fill="#FFD76A" />
                <text x="322" y="203" textAnchor="middle" fill="#FFD76A" fontSize="11" fontWeight="600">
                  Year 4
                </text>
                <text x="312" y="22" textAnchor="middle" fill="#FFD76A" fontSize="10">
                  Launch Ready
                </text>
              </svg>

              <p className="border-t border-[#292F39] pt-4 text-xs leading-relaxed text-[#A5ACB8]">
                Built for Indian B.Tech CSE students — works fully offline in your browser with no
                accounts, logins, or distractions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Connected Eight-Semester Journey Preview */}
      <section className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#F2C14E]">Eight-Semester Journey</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl">
              Step calmly from first program to graduation
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('roadmap', 1)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD76A] hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>Open full roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {YEAR_GROUPS.map((group, gIdx) => {
            const groupSems = SEMESTERS.filter((s) => group.semesters.includes(s.number));
            return (
              <div
                key={group.year}
                className="relative flex flex-col justify-between rounded-2xl border border-[#292F39] bg-[#141922] p-6"
              >
                <div>
                  <MetaLine items={[`0${gIdx + 1}. ${group.label}`, group.theme]} />
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5ACB8]">{group.summary}</p>
                </div>

                {/* Connected pair of semesters inside the year */}
                <div className="relative mt-6 space-y-3">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-6 left-[17px] top-6 w-px bg-[#F2C14E]/35"
                  />
                  {groupSems.map((sem) => (
                    <button
                      key={sem.number}
                      type="button"
                      onClick={() => onNavigate('roadmap', sem.number)}
                      className="group relative flex w-full items-start gap-4 rounded-xl border border-[#292F39] bg-[#10141A] p-3.5 text-left transition-colors hover:border-[#F2C14E]/60 cursor-pointer"
                    >
                      <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F2C14E]/50 bg-[#141922] text-xs font-semibold tabular-nums text-[#FFD76A]">
                        S{sem.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
                            Semester {sem.number}: {sem.shortTitle}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-[#A5ACB8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F2C14E]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#A5ACB8]">{sem.tagline}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Essential Skill Categories + Welcoming Philosophy */}
      <section className="grid grid-cols-1 gap-8 border-t border-[#292F39] pt-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#F2C14E]">Why This Handbook Exists</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl">
            Direction before speed
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
            College gives you dozens of subjects while the internet pushes hundreds of frameworks.
            PIOMIX – MISSION CSE connects your university academics with practical software
            engineering so you always know what is essential right now, what can wait until next
            year, and why each skill matters.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#FFD76A] hover:underline cursor-pointer"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Explore interactive skill trees</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onNavigate('skills', category)}
              className="group rounded-xl border border-[#292F39] bg-[#141922] p-5 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
            >
              <Layers className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
                {category}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A5ACB8]">
                {category === 'Programming' && 'Choose one core language per stage: C, C++, Python, Java, or JavaScript.'}
                {category === 'Computer Science Fundamentals' && 'DSA, OOP, DBMS, OS, Networks, Architecture, Software Engineering, and TOC.'}
                {category === 'Development' && 'HTML, CSS, React, Node.js, REST APIs, Databases, Testing, and Deployment.'}
                {category === 'Developer Tools' && 'VS Code, Git, GitHub, Linux, Command Line, and independent debugging.'}
                {category === 'Advanced Technical Areas' && 'AI, Machine Learning, Data Science, Cybersecurity, Cloud, Distributed Systems, and IoT.'}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Projects & Careers Preview Split */}
      <section className="grid grid-cols-1 gap-8 border-t border-[#292F39] pt-14 lg:grid-cols-2">
        {/* Project Hub Preview */}
        <div className="flex flex-col">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F2C14E]">Project Hub</p>
              <h2 className="mt-1 text-2xl font-semibold text-[#F4F5F7]">
                Solve real problems, not clones
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#FFD76A] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>All 24 projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate('projects', project.id)}
                className="group block w-full rounded-xl border border-[#292F39] bg-[#141922] p-5 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
              >
                <MetaLine items={[project.difficulty, project.category, project.recommendedSemester]} />
                <h3 className="mt-2 flex items-center justify-between gap-3 text-base font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
                  <span>{project.title}</span>
                  <FolderGit2 className="h-4 w-4 shrink-0 text-[#F2C14E]/80" aria-hidden="true" />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5ACB8]">
                  {project.problemStatement}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Career Guide Preview */}
        <div className="flex flex-col">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F2C14E]">Career Guide</p>
              <h2 className="mt-1 text-2xl font-semibold text-[#F4F5F7]">
                Compare pathways objectively
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#FFD76A] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Explore paths</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {featuredCareers.map((career) => (
              <button
                key={career.id}
                type="button"
                onClick={() => onNavigate('careers', career.id)}
                className="group flex flex-col justify-between rounded-xl border border-[#292F39] bg-[#141922] p-5 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
              >
                <div>
                  <MetaLine items={[career.track]} />
                  <h3 className="mt-2 text-base font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
                    {career.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5ACB8]">{career.overview}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#F2C14E]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View requirements</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities & Student Guidance Preview */}
      <section className="grid grid-cols-1 gap-6 border-t border-[#292F39] pt-14 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('opportunities')}
          className="group rounded-2xl border border-[#292F39] bg-[#141922] p-6 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
        >
          <Trophy className="h-5 w-5 text-[#F2C14E]" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
            Opportunities Guide
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8]">
            Evergreen preparation guides for {OPPORTUNITIES.length} high-value experiences:
            hackathons, internships, open source, contests, research, and entrepreneurship.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD76A]">
            <span>Read preparation guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('resources')}
          className="group rounded-2xl border border-[#292F39] bg-[#141922] p-6 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
        >
          <BookMarked className="h-5 w-5 text-[#F2C14E]" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
            Verified Resource Library
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8]">
            Curated academic courses, project curricula, documentation, practice platforms, and
            standard textbooks — with zero fabricated titles or external link clutter.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD76A]">
            <span>Browse library</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('student-guide')}
          className="group rounded-2xl border border-[#292F39] bg-[#141922] p-6 text-left transition-colors hover:border-[#F2C14E]/50 cursor-pointer"
        >
          <Compass className="h-5 w-5 text-[#F2C14E]" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-[#F4F5F7] group-hover:text-[#FFD76A]">
            Student Survival Guide
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A5ACB8]">
            Practical advice for CGPA balance, lab vivas, steady habits, common mistakes, and
            concise quick-reference sheets for Git, SQL, Linux, and Big-O.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD76A]">
            <span>Open survival guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </section>

      {/* Closing CTA */}
      <section className="rounded-2xl border border-[#292F39] bg-[#10141A] px-6 py-10 text-center sm:px-10 sm:py-12">
        <h2 className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl">
          Start with the semester you are in today.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
          You do not need to finish four years of learning in one month. Pick your current stage,
          focus on the essential skills first, and build steadily.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('roadmap', 1)}
            className="gold-glow-subtle inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2C14E] px-6 py-2.5 text-sm font-semibold text-[#090B0F] transition-colors hover:bg-[#FFD76A] cursor-pointer"
          >
            <span>Open 4-Year Roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('specializations')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#292F39] bg-[#141922] px-6 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/60 hover:text-[#FFD76A] cursor-pointer"
          >
            <span>Compare Specializations</span>
          </button>
        </div>
      </section>
    </div>
  );
}
