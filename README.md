# PIOMIX – MISSION CSE

> "Your four-year direction, one semester at a time."

## Overview

**PIOMIX – MISSION CSE** is a static, client-side educational handbook built for Indian B.Tech Computer Science and Engineering students. It provides a structured path from Semester 1 to graduation—helping students decide what to learn, when to learn it, why each foundation matters, which projects to build, and how to prepare for industry roles, higher studies, or independent paths.

The application runs completely in the browser using local TypeScript datasets. It requires no backend server, database, authentication, analytics, or external API calls.

## Key Features

- **Eight-Semester Roadmap** — One common foundational curriculum spanning four academic years, with detailed objectives, programming languages, skill breakdowns, tools, projects, habits, common mistakes, academic preparation notes, and self-review checklists for each semester.
- **Skill Navigator** — Categorized catalog across Programming, CS Fundamentals, Development, Developer Tools, and Advanced Technical Areas, paired with clickable progression skill trees showing prerequisites and learning sequences.
- **Specialization Guide** — Objective overview of how core CSE fundamentals connect to AI/ML, Data Science, Cybersecurity, Cloud Computing and DevOps, IoT, and Software Development.
- **Project Hub** — 24 problem-oriented projects filterable by difficulty, category, recommended semester, language/stack, and individual/team format, each with development stages and downloadable planning sheets.
- **Resource Library** — Curated academic courses, OpenCourseWare, project-based curricula, documentation, practice platforms, and reference books organized by topic, type, and level without external link clutter.
- **Career Guide** — Industry, higher education, research, and independent pathways with an interactive side-by-side comparison table covering responsibilities, skills, foundations, tools, and preparation.
- **Opportunities Guide** — Evergreen preparation playbooks for hackathons, internships, open source, competitive programming, undergraduate research, and entrepreneurship.
- **Student Survival Guide** — Practical advice for academic management, technical habits, personal development, common student mistakes, and concise Quick Reference cards (Git, Big-O, SQL, Linux, programming concepts, and HTTP status codes).
- **Technical Glossary & Global Search** — Searchable plain-language definitions of core CSE terms and instant client-side search (`Ctrl+K` / `Cmd+K`) across every handbook section.
- **Print & Offline Guides** — Print-friendly views via `@media print` and browser-generated `.txt` downloads for semesters, the four-year summary, the skill map, project planning sheets, and the academic guide.
- **Golden Gear Trail & Creator Panel** — Lightweight pointer- and touch-following SVG gear animation respecting `prefers-reduced-motion`, alongside an accessible crown popover introducing the platform creator.

## Technology Stack

Only technologies actively used in the application are listed below:

- **React 19** (`react`, `react-dom`) — Component-based UI and client-side state navigation
- **TypeScript** — Typed curriculum datasets and application logic
- **Vite** — Development server and production bundler
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — Utility-first styling, dark theme tokens, and responsive layouts
- **Lucide React** (`lucide-react`) — Interface iconography
- **CSS & Inline SVG** — Keyframe transitions, print styles, faint section-specific background motifs, and the Golden Gear Trail effect

## Project Structure

```text
src/
├── components/   # Navbar, Footer, CrownProfile, GlobalSearch, SkillTree, Accordion, GoldenGearTrail, Layout
├── data/         # Local TypeScript datasets (semesters, skills, specializations, projects, resources, careers, opportunities, glossary, studentGuide)
├── pages/        # Home, Roadmap, Skills, Specializations, Projects, Resources, Careers, Opportunities, StudentGuide, Glossary
├── types/        # Shared TypeScript interfaces
├── utils/        # Client-side search index and print/download helpers
├── App.tsx       # Root layout and client-side navigation shell
├── index.css     # Tailwind theme configuration, animations, reduced-motion, and print styles
└── main.tsx      # Application entry point
```

## Getting Started

Install dependencies and start the development server locally:

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Bundle the production static site into `dist/` |
| `npm run preview` | Preview the built production bundle locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

## Academic Note

This platform provides independent educational guidance and does not replace official university syllabi, credit requirements, or examination regulations.

## Creator

Created by **Pratik Mani**, B.Tech Computer Science and Engineering student at Adamas University.
