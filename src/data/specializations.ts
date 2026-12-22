import { SpecializationData } from '../types';

export const SPECIALIZATIONS: SpecializationData[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence and Machine Learning',
    shortTitle: 'AI & ML',
    summary: 'Building mathematical and software systems that learn patterns, evaluate predictions carefully, and support decision-making.',
    whatItInvolves:
      'AI/ML blends computer science with linear algebra, probability, and careful experimentation. Practical engineering work is less about magical models and more about framing clear questions, cleaning messy datasets, choosing sensible baselines, diagnosing errors, and deploying trustworthy systems.',
    whoMightEnjoy:
      'Students who enjoy mathematics, statistical thinking, iterative experimentation, reading technical papers, and analyzing why a system made a particular mistake.',
    whyCoreMatters:
      'Common CSE foundations prevent fragile ML work: DSA keeps pipelines fast, DBMS/SQL manages training data, and Software Engineering ensures models can actually be tested and integrated cleanly.',
    foundationalSkills: [
      { skill: 'Mathematics (Linear Algebra & Probability)', role: 'Explains how optimization, gradients, vectors, and uncertainty actually behave.', priority: 'Essential' },
      { skill: 'Python', role: 'Standard ecosystem language for data manipulation, experiments, and modeling.', priority: 'Essential' },
      { skill: 'Statistics & Evaluation Metrics', role: 'Stops you from mistaking lucky accuracy or data leakage for genuine learning.', priority: 'Essential' },
      { skill: 'Data Structures & Algorithms', role: 'Helps write efficient preprocessing pipelines and understand search/graph AI methods.', priority: 'Essential' },
      { skill: 'Model Evaluation & Error Analysis', role: 'Reveals failure modes, class imbalance, and edge cases before real use.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Strengthen Python scripting and engineering math (matrices, probability, calculus basics).',
      'Learn SQL and tabular data cleaning so you can trust input datasets.',
      'Study core statistics, distributions, train/validation/test splits, and evaluation metrics.',
      'Implement classical ML baselines (linear/logistic regression, trees, k-NN) before deep learning.',
      'Practice diagnosing overfitting, underfitting, and dataset bias on real datasets.',
      'Build one reproducible end-to-end prototype with documented limitations.',
    ],
    tools: ['Python', 'Jupyter / Notebooks', 'NumPy & Pandas concepts', 'Scikit-learn basics', 'SQL', 'Git'],
    beginnerProjects: [
      'Course-wise student attendance risk explainer using simple interpretable rules and logistic baseline',
      'Public city rainfall or air-quality exploratory trend notebook with honest missing-data handling',
    ],
    intermediateProjects: [
      'Indian regional transit delay estimator with baseline vs improved feature comparison',
      'Documented resume-to-role keyword matcher focusing on transparent scoring and false-positive analysis',
    ],
    careerOpportunities: [
      'Machine Learning Engineer (often requiring solid software + data fundamentals)',
      'Applied Research Assistant or M.Tech/MS Research track',
      'Data Scientist or Analytics Engineer',
      'ML Platform / MLOps Software Engineer',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    shortTitle: 'Data Science',
    summary: 'Extracting reliable, understandable insights from real-world records through SQL, statistics, cleaning, and clear visualization.',
    whatItInvolves:
      'Data Science turns raw operational records into structured decisions. Most day-to-day work involves clarifying the business or scientific question, cleaning inconsistent data, computing defensible metrics, checking statistical assumptions, and communicating findings clearly to non-engineers.',
    whoMightEnjoy:
      'Students who like detective work inside datasets, visual storytelling, clear writing, and connecting numbers directly to real human outcomes.',
    whyCoreMatters:
      'Relational databases and SQL from Semesters 3–4 power data extraction; statistics and programming help automate repeatable, verifiable analysis.',
    foundationalSkills: [
      { skill: 'SQL', role: 'Primary tool for querying, joining, and aggregating structured organizational data.', priority: 'Essential' },
      { skill: 'Python', role: 'Flexible environment for cleaning, reshaping, statistical checks, and charts.', priority: 'Essential' },
      { skill: 'Statistics', role: 'Guards against false patterns, biased samples, and misleading averages.', priority: 'Essential' },
      { skill: 'Data Cleaning & EDA', role: 'Catches duplicates, broken units, missing fields, and unexpected outliers.', priority: 'Essential' },
      { skill: 'Data Visualization & Communication', role: 'Turns complex results into honest, easy-to-scan charts and narratives.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Master SQL joins, grouping, filtering, and window-function intuition.',
      'Build comfort cleaning messy CSV/JSON datasets in Python.',
      'Practice exploratory data analysis (EDA) with honest summary tables and charts.',
      'Learn foundational probability, hypothesis testing, and correlation vs causation.',
      'Add introductory predictive modeling after descriptive analytics feels natural.',
    ],
    tools: ['SQL / PostgreSQL / SQLite', 'Python', 'Spreadsheet analysis', 'Charting libraries', 'Markdown reports'],
    beginnerProjects: [
      'Public electricity consumption or railway timetable pattern analysis with clean charts',
      'Personal semester study-time vs revision outcome tracker analysis using synthetic sample data',
    ],
    intermediateProjects: [
      'Interactive college library demand forecasting report helping plan exam-season book availability',
      'Multi-table municipal complaint turnaround dashboard highlighting bottleneck categories',
    ],
    careerOpportunities: [
      'Data Analyst / Business Analyst',
      'Data Scientist',
      'Data Engineer (focusing more on pipelines and storage)',
      'Research & Policy Analytics roles',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    summary: 'Understanding how software and networks fail so you can defend systems, data, and users ethically.',
    whatItInvolves:
      'Cybersecurity is grounded in systems curiosity. Defenders analyze traffic, harden configurations, review code for injection or access bugs, design authentication properly, and respond calmly when anomalies occur. Ethical responsibility and permission are non-negotiable.',
    whoMightEnjoy:
      'Students who enjoy puzzles, digging into how Linux and network packets behave, reading documentation carefully, and thinking about edge-case failures.',
    whyCoreMatters:
      'You cannot secure what you do not understand. Operating Systems, Computer Networks, DBMS, and Web fundamentals from your common roadmap are the exact backbone of security.',
    foundationalSkills: [
      { skill: 'Computer Networks', role: 'Explains packets, ports, DNS, TLS, firewalls, and traffic anomalies.', priority: 'Essential' },
      { skill: 'Operating Systems & Linux', role: 'Controls users, permissions, processes, memory boundaries, and system logs.', priority: 'Essential' },
      { skill: 'Programming & Scripting', role: 'Enables auditing source code and writing defensive inspection scripts.', priority: 'Essential' },
      { skill: 'Web & API Security Basics', role: 'Helps prevent common bugs like SQL injection, XSS, and broken access checks.', priority: 'Essential' },
      { skill: 'Cryptography Fundamentals', role: 'Clarifies hashing, salting, symmetric vs asymmetric encryption, and signatures.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Build solid Linux command-line and file permission fluency.',
      'Master TCP/IP, DNS, HTTP/HTTPS, and inspect your own local network traffic legally.',
      'Understand core web vulnerabilities (OWASP concepts) and how secure coding prevents them.',
      'Learn cryptography fundamentals (never invent your own crypto; understand how standards work).',
      'Practice only inside authorized, isolated labs and defensive code-review exercises.',
    ],
    tools: ['Linux', 'Wireshark (own/lab traffic)', 'Git & static analyzers', 'curl / HTTP inspectors', 'Virtual machines'],
    beginnerProjects: [
      'Local password-policy & entropy auditor explaining common weak patterns clearly',
      'Safe static HTML/JS checklist tool that flags risky form or header practices in sample snippets',
    ],
    intermediateProjects: [
      'Server log anomaly detector flagging suspicious repeated access patterns on sample logs',
      'Educational HTTP security-header analyzer explaining CSP, HSTS, and cookie flags in plain English',
    ],
    careerOpportunities: [
      'Security Analyst (SOC / Defensive operations)',
      'Application Security Engineer',
      'Network Security Engineer',
      'Cloud Security & Governance roles',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing and DevOps',
    shortTitle: 'Cloud & DevOps',
    summary: 'Designing dependable infrastructure, repeatable builds, containers, and resilient deployments.',
    whatItInvolves:
      'Cloud and DevOps engineers bridge software development and reliable operations. They automate testing and deployment pipelines, manage virtual networks and permissions, package applications into containers, monitor reliability, and keep infrastructure costs sensible.',
    whoMightEnjoy:
      'Students who enjoy systems reliability, automation, troubleshooting Linux environments, and helping entire engineering teams ship smoothly.',
    whyCoreMatters:
      'Strong Operating Systems, Computer Networks, Git, and Software Engineering foundations make cloud platforms intuitive rather than a maze of vendor buttons.',
    foundationalSkills: [
      { skill: 'Linux & Scripting', role: 'Foundation of nearly all cloud servers, containers, and automation scripts.', priority: 'Essential' },
      { skill: 'Networking Fundamentals', role: 'Essential for subnets, DNS, load balancers, TLS, and firewall policies.', priority: 'Essential' },
      { skill: 'Virtualization & Containers', role: 'Explains how isolated environments keep builds predictable everywhere.', priority: 'Essential' },
      { skill: 'CI/CD Concepts', role: 'Automates linting, testing, and repeatable releases on code changes.', priority: 'Recommended' },
      { skill: 'Distributed Systems Basics', role: 'Helps reason about backups, latency, scaling, and partial failures.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Master Linux command line, SSH concepts, environment variables, and shell scripting.',
      'Deepen networking intuition: ports, reverse proxies, DNS records, and HTTPS.',
      'Learn containerization fundamentals (Dockerfiles, images, volumes, networks).',
      'Build automated lint/test/build workflows on a Git repository.',
      'Explore core cloud primitives (compute, object storage, IAM least-privilege, monitoring).',
    ],
    tools: ['Linux', 'Git', 'Docker', 'CI workflows (e.g. GitHub Actions concept)', 'Reverse proxy basics'],
    beginnerProjects: [
      'Containerized multi-service student app running database + API cleanly with one command',
      'Automated repository health script verifying formatting, tests, and missing config docs',
    ],
    intermediateProjects: [
      'Zero-downtime deployment simulation using two local app containers behind a reverse proxy',
      'Synthetic uptime and response-time check tool writing plain structured CSV logs',
    ],
    careerOpportunities: [
      'Cloud Engineer',
      'DevOps / Build & Release Engineer',
      'Site Reliability Engineer (SRE)',
      'Platform & Infrastructure Developer',
    ],
  },
  {
    id: 'iot',
    title: 'Internet of Things (IoT)',
    shortTitle: 'IoT & Embedded',
    summary: 'Connecting sensors, microcontrollers, and lightweight firmware with reliable networks and dashboards.',
    whatItInvolves:
      'IoT sits where physical electronics meet embedded C/C++ programming and networking. Engineers work within tight memory, battery, and connectivity constraints to gather accurate readings and trigger safe real-world actions.',
    whoMightEnjoy:
      'Students who like seeing code blink lights, read temperature or soil moisture, debug physical wiring, and solve practical hardware-software problems.',
    whyCoreMatters:
      'C programming, Computer Architecture, Operating Systems concepts (interrupts, concurrency), and Networking directly govern embedded reliability.',
    foundationalSkills: [
      { skill: 'C / C++', role: 'Primary languages for predictable performance on resource-limited microcontrollers.', priority: 'Essential' },
      { skill: 'Basic Electronics & Sensors', role: 'Helps read pinouts, voltage limits, pull-up resistors, and noisy readings safely.', priority: 'Essential' },
      { skill: 'Microcontrollers & Embedded Basics', role: 'Teaches GPIO, timers, serial communication (UART/I2C/SPI), and low-power design.', priority: 'Essential' },
      { skill: 'Device Communication & Networking', role: 'Moves sensor readings reliably via lightweight protocols like MQTT or HTTP.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Strengthen C fundamentals: bitwise operations, structs, pointers, and state machines.',
      'Practice basic breadboard circuits safely with LEDs, buttons, and simple sensors.',
      'Learn microcontroller serial protocols and clean noise-filtering logic.',
      'Connect readings over local Wi-Fi/HTTP or MQTT to a simple logging dashboard.',
      'Account for flaky power, reconnect retries, and clear error states.',
    ],
    tools: ['C/C++', 'Microcontroller kits (e.g. Arduino / ESP32)', 'Serial monitor', 'MQTT concepts', 'Multimeter basics'],
    beginnerProjects: [
      'Lab room temperature and humidity threshold alert logger with sensor-noise smoothing',
      'Smart desk study-timer and posture/break reminder using simple ultrasonic or button input',
    ],
    intermediateProjects: [
      'Campus water-tank level monitor with local dashboard and stale-reading detection',
      'Automated plant-watering prototype storing historical moisture logs safely across power resets',
    ],
    careerOpportunities: [
      'Embedded Software Engineer',
      'IoT Solutions Developer',
      'Firmware Engineer',
      'Hardware-Software Integration Engineer',
    ],
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    shortTitle: 'Software Dev',
    summary: 'Designing, building, testing, and evolving dependable web, mobile, desktop, and backend applications.',
    whatItInvolves:
      'Software development turns real user needs into clean, reliable, maintainable products. It combines algorithmic thinking, sound data modeling, readable architecture, thoughtful UI/UX, automated testing, and steady teamwork.',
    whoMightEnjoy:
      'Students who love turning an idea into a crisp, usable tool that solves everyday friction for real people.',
    whyCoreMatters:
      'Every single subject in the common roadmap — DSA, OOP, DBMS, OS, Networks, and Software Engineering — contributes directly to everyday engineering craft.',
    foundationalSkills: [
      { skill: 'Programming & OOP', role: 'Clean modularity, readable abstractions, and predictable code structure.', priority: 'Essential' },
      { skill: 'DSA', role: 'Keeps data processing responsive and prepares you for technical interviews.', priority: 'Essential' },
      { skill: 'Databases & APIs', role: 'Connects durable structured storage to clean frontend and mobile clients.', priority: 'Essential' },
      { skill: 'Testing & Software Engineering', role: 'Prevents regressions and supports healthy multi-person collaboration.', priority: 'Essential' },
      { skill: 'System Design Basics', role: 'Guides architecture choices as usage and complexity expand.', priority: 'Recommended' },
    ],
    learningSequence: [
      'Master one primary language deeply plus Git/GitHub habits.',
      'Learn DSA, OOP, and relational database modeling thoroughly.',
      'Choose a focus layer (frontend web, backend API, or mobile) and build complete apps.',
      'Add automated testing, accessible UI design, and clear documentation.',
      'Study system design fundamentals and learn from real code reviews.',
    ],
    tools: ['Git & GitHub', 'TypeScript / Java / Python / Go', 'React or mobile toolkit', 'PostgreSQL / SQLite', 'Test runners'],
    beginnerProjects: [
      'Accessible semester timetable & attendance shortage calculator for Indian credit schemes',
      'Department lab equipment borrow/return tracker with clean search and due-date filters',
    ],
    intermediateProjects: [
      'Multi-role college placement notice and interview-experience archive (local/structured)',
      'Collaborative project sprint board with keyboard navigation, tests, and audit history',
    ],
    careerOpportunities: [
      'Software Development Engineer (SDE)',
      'Frontend / Backend / Full-Stack Developer',
      'Mobile Application Developer',
      'Quality & Test Automation Engineer',
    ],
  },
];
