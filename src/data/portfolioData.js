// Single source of truth for Keerthana R's public developer portfolio.
// Privacy rule: NO personal email address and NO phone number anywhere here.
// LinkedIn is the sole direct contact method.

export const PROFILE = {
  name: "Keerthana R",
  initials: "KR",
  shortRole: "AWS SAA-C03 • Java & Full-Stack",
  headline:
    "CSE Undergraduate | AWS Certified Solutions Architect – Associate | Java & Full-Stack Developer",
  intro:
    "Computer Science and Engineering undergraduate with hands-on Java backend and AI prompt engineering internship experience. Passionate about building secure backend systems, full-stack applications and cloud-ready solutions.",
  statusLabel: "CSE Undergraduate",
  institution: "Kongu Engineering College",
  degree: "B.E. Computer Science and Engineering",
  academicPeriod: "2024 – 2028",
  graduation: "June 2028",
  cgpa: "8.00/10",
  location: "Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/keerthana-rajendran357/",
  github: "https://github.com/keerthana2k7",
  hackerrank: "https://www.hackerrank.com/profile/keerthana_rajva1",
  geeksforgeeks: "https://www.geeksforgeeks.org/profile/keerthanarfp0j",
};

export const HIGHLIGHTS = [
  { value: "8.00", label: "CGPA (out of 10)" },
  { value: "2", label: "Completed Internships" },
  { value: "AWS SAA", label: "Cloud Certification" },
  { value: "2028", label: "Expected Graduation" },
];

export const EXPERIENCES = [
  {
    id: "virdhi",
    company: "Virdhi Tech Lab Pvt. Ltd.",
    role: "AI Prompt Engineering Intern",
    duration: "June 2026 – July 2026",
    status: "Completed",
    technologies: ["Prompt Engineering", "LLMs", "NLP", "UI/UX Collaboration"],
    responsibilities: [
      "Designed, tested, and refined prompts while evaluating AI outputs for accuracy, relevance, and alignment with user-focused project requirements.",
      "Transferred project knowledge to two new interns and collaborated across the team, gaining hands-on UI/UX design exposure.",
    ],
    outcomes: [
      "Structured evaluation workflow for aligning generative AI responses with concrete user requirements.",
      "Experience mentoring incoming interns through concise knowledge transfer.",
    ],
    contributions: [
      "Refined prompt strategies across project tasks and supported onboarding for two incoming interns.",
    ],
  },
  {
    id: "zoho",
    company: "Zoho Corporation",
    role: "Java Backend Intern",
    duration: "December 2025 – May 2026",
    status: "Completed",
    technologies: ["Java", "OOP", "Backend Engineering", "Production Debugging"],
    responsibilities: [
      "Reviewed and updated Java codebases with backend engineers on the Technical Staff team, applying OOP design principles to internal systems.",
      "Diagnosed and resolved backend issues in a production environment.",
    ],
    outcomes: [
      "Practical understanding of collaborative code review, maintainable OOP design, and production troubleshooting.",
      "Earned a \"good\" internship performance rating.",
    ],
    contributions: [
      "Contributed updates to internal Java systems and resolved production backend defects alongside the Technical Staff team.",
    ],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Full-Stack Development",
  "Backend Development",
  "Java Applications",
  "Cloud-Ready Applications",
  "AI/ML Applications",
];

export const FEATURED_PROJECTS = [
  {
    slug: "educloud",
    title: "EduCloud – Student Management System",
    shortSummary:
      "Role-based academic platform built with Java 21, Spring Boot 3.5.16, Spring Security 6, MySQL 8, Flyway, and React 18 across Admin, Faculty, and Student workspaces.",
    categories: [
      "Full-Stack Development",
      "Backend Development",
      "Java Applications",
      "Cloud-Ready Applications",
    ],
    status: "In Progress (Modules 1–7 complete; Docker configs added; AWS deployment planned)",
    ownership: "Personal Project",
    repo: "https://github.com/keerthana2k7/EduCloud",
    live: null,
    tech: [
      "Java 21",
      "Spring Boot 3.5.16",
      "Spring Security 6",
      "Spring Data JPA",
      "MySQL 8",
      "Flyway",
      "JWT (jjwt 0.13.0)",
      "React 18",
      "Vite 6",
      "Tailwind CSS 3",
      "Recharts",
      "Docker (config)",
      "Nginx (config)",
      "JUnit 5",
    ],
    overview:
      "EduCloud is a full-stack Student Management System designed to centralize student and faculty directories, enrollments, attendance, examinations, CBCS grading, announcements, documents, dashboards, CSV reporting, and immutable security audit logs across Administrator, Faculty, and Student roles.",
    problem:
      "Academic workflows spread across spreadsheets and disconnected tools create inconsistent attendance records, error-prone manual grade calculation, weak access boundaries, and little auditability.",
    solution:
      "A layered Spring Boot REST API backed by a normalized 16-table MySQL 8 schema and Flyway migrations, paired with a React 18 + Tailwind CSS frontend enforcing role-based workspaces and hardened session management.",
    architecture: [
      "React 18 SPA (Vite 6 / Tailwind CSS)",
      "Spring Boot 3.5.16 REST API (14 controllers)",
      "Spring Security 6 (JWT + CSRF + RBAC)",
      "Spring Data JPA + Flyway (V1–V3)",
      "MySQL 8 (16 normalized tables)",
      "LocalStorageService (S3 adapter stubbed)",
    ],
    features: [
      "Role-based workspaces for Administrator (12 pages), Faculty (9 pages), and Student (8 pages) connected to REST APIs",
      "14 REST controllers with 78 endpoint mappings covering authentication, departments, students, faculty, courses, enrollments, attendance, exams, marks, announcements, documents, dashboards, reports, and audit logs",
      "Paginated search, filtering, sorting, and soft deactivation for core academic records",
      "Bulk and single attendance marking with < 75% warnings and server-side 10-point CBCS grading with SGPA/CGPA computation",
      "Magic-byte validated file upload/download (local storage) and formula-safe RFC-4180 CSV exports",
      "29 JUnit 5 tests across 8 classes (H2 MySQL mode) plus multi-stage Dockerfiles, Nginx reverse proxy, and Compose configs",
    ],
    dbAndApi:
      "16 normalized MySQL 8 tables managed with Flyway (V1–V3 production migrations; V99 fictional dev-only seed). OpenAPI/Swagger UI available via springdoc-openapi in dev profile (disabled by default in production).",
    security: [
      "Stateless HMAC-SHA JWT access tokens kept in frontend memory only",
      "SHA-256-hashed rotating refresh tokens in HttpOnly, SameSite=Lax cookies with reuse detection",
      "Double-submit CSRF protection (X-XSRF-TOKEN) on cookie-authenticated endpoints",
      "Sliding-window login rate limiter, BCrypt password hashing, RBAC, and IDOR ownership guards",
      "Security headers (X-Frame-Options: DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS) and magic-byte upload checks",
    ],
    contribution:
      "Solo developer responsible for system architecture, database schema design, Spring Boot backend APIs, authentication/security layer, React frontend integration, JUnit tests, and Docker/Nginx configuration.",
    challenges: [
      "Preventing token theft and replay by combining in-memory access tokens with hashed refresh-token rotation and reuse detection.",
      "Designing IDOR-safe ownership guards across three overlapping roles (Admin, Faculty, Student).",
      "Widening grade-point precision cleanly with Flyway V3 for 10.00 CBCS grade calculations.",
    ],
    planned: [
      "Live Docker Compose verification (pending Docker Desktop runtime verification)",
      "Testcontainers MySQL integration tests and Vitest frontend component tests",
      "AWS deployment (EC2, private RDS MySQL, private S3 with AWS SDK v2 wiring for S3StorageService, CloudWatch) and deployment CI/CD",
    ],
  },
  {
    slug: "rvks-farm-management",
    title: "RVKS – Farm Management System",
    shortSummary:
      "Offline-capable poultry farm and feed mill operations platform built with Python, Flask, JavaScript, SQLite, Docker Compose, and Progressive Web App support.",
    categories: ["Full-Stack Development", "Backend Development", "Cloud-Ready Applications"],
    status: "Completed",
    ownership: "Personal Project",
    repo: "https://github.com/keerthana2k7/RVKS_WEB",
    live: null,
    tech: [
      "Python",
      "Flask",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SQLite",
      "Docker",
      "Docker Compose",
      "Gunicorn",
      "PWA",
      "IndexedDB",
      "Chart.js",
    ],
    overview:
      "RVKS WEB is an operational platform for family poultry farm management and on-farm feed milling, supporting flock and mortality tracking, egg production and sales, feed recipes, raw material deals, worker attendance, payroll, and financial reporting.",
    problem:
      "Paper-based tracking in poultry sheds causes stock discrepancies, delayed mortality visibility, error-prone wage calculations, and data loss in low-connectivity environments.",
    solution:
      "A single-owner Flask + SQLite web application packaged as an installable Progressive Web App with IndexedDB offline queueing and automatic background synchronization when connectivity returns.",
    architecture: [
      "Installable PWA (HTML/CSS/JS + Service Worker)",
      "IndexedDB Offline Sync Queue (/api/sync)",
      "Flask REST API (Gunicorn, non-root Docker)",
      "SQLite with Check Constraints & Audit Ledger",
    ],
    features: [
      "Live flock inventory and atomic mortality ledger with database check constraints preventing negative counts",
      "Daily egg production, damaged/sold tracking, revenue calculations, and 14-day trend charts",
      "Custom feed recipes with ingredient shortage prevention and cost-per-kg accounting",
      "Raw material deal tracking, supplier balances, worker attendance (duplicate prevention), and automated payroll calculations",
      "Financial summary, print views, and formula-safe CSV exports",
      "31 automated tests covering farm logic (5), API endpoints (12), and security hardening (14)",
    ],
    dbAndApi:
      "Parameterized SQLite queries with relational schema migrations, check constraints, and dedicated Flask route modules for auth, birds, eggs, feed, raw materials, workers, finance, reports, sync, and admin.",
    security: [
      "Single-role Farm Owner / Admin access with salted scrypt password hashing and no default credentials",
      "HttpOnly, SameSite=Lax, Secure (prod) session cookies with CSRF token verification and origin checks",
      "Server-side session revocation on logout/rotation, brute-force rate limiting (429), CSP, and CSV formula sanitization",
      "Docker container runs as a non-root user with dropped capabilities and read-only root filesystem",
    ],
    contribution:
      "Solo developer designing the operational workflows, database schema, Flask backend, offline-first PWA frontend, security hardening, Docker setup, and automated test suite.",
    challenges: [
      "Handling offline field entries reliably through IndexedDB queueing without duplicating records during sync.",
      "Hardening frontend Content Security Policy by vendoring Chart.js locally and removing inline event handlers.",
    ],
    planned: [
      "Deploy behind an HTTPS reverse proxy (Nginx or Caddy) for external mobile access.",
      "Add automated off-host encrypted database backups.",
    ],
  },
  {
    slug: "smart-canteen-system",
    title: "Smart Canteen System",
    shortSummary:
      "Java Swing and console desktop application backed by JDBC and MySQL for time-slot meal pre-ordering, order tracking, inventory updates, and sales analysis.",
    categories: ["Java Applications", "Backend Development"],
    status: "Completed",
    ownership: "Personal Project",
    repo: "https://github.com/keerthana2k7/Smart-Canteen-System",
    live: null,
    tech: ["Java", "Java Swing", "JDBC", "MySQL", "OOP"],
    overview:
      "Smart Canteen System streamlines college cafeteria ordering by pairing student and administrator interfaces (Java Swing GUI and console mode) with a relational MySQL database via JDBC.",
    problem:
      "Peak-hour campus cafeteria rushes create counter congestion, manual ticket mistakes, mid-break stockouts, and slow cash reconciliation.",
    solution:
      "A slot-based pre-ordering system letting students reserve meals for 30-minute break intervals while administrators manage menu availability, stock levels, order queues, and sales reports.",
    architecture: [
      "Student & Admin UI (Java Swing + Console)",
      "OOP Domain Layer (MenuItem, Order, Payment)",
      "JDBC Persistence (PreparedStatement)",
      "MySQL 8 (6 relational tables)",
    ],
    features: [
      "Separate student and administrator portals for browsing, ordering, cancellation, and menu management",
      "Time-slot meal pre-ordering across 16 thirty-minute intervals with system-clock validation",
      "Cart quantity management, subtotal calculation, simulated digital wallet payments, and status tracking",
      "FIFO linked-list order queue and stock-guarded inventory updates with sales analysis",
    ],
    dbAndApi:
      "Relational MySQL schema (`smart_canteen`) with 6 tables: users, admins, menu_items, orders, order_items, and payments connected through foreign keys and JDBC PreparedStatements.",
    security: [
      "Parameterized JDBC PreparedStatement queries to prevent SQL injection.",
      "Separation of student and administrator login workflows.",
    ],
    contribution:
      "Solo developer implementing the OOP models, Java Swing GUI, console workflow, JDBC persistence layer, and MySQL database schema.",
    challenges: [
      "Coordinating stock deductions cleanly with order creation and cancellation.",
      "Validating selected 30-minute pickup slots against the live system clock.",
    ],
    planned: [
      "QR-code pickup verification tokens.",
      "Migration to a Spring Boot REST API to support web and mobile clients.",
    ],
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    slug: "devtrack",
    title: "DevTrack (DAS_MAP) – DSA & Full-Stack Roadmap Tracker",
    categories: ["Full-Stack Development"],
    ownership: "Personal Project",
    status: "Completed",
    summary:
      "Interactive React 19 + TypeScript developer roadmap tracking 344 topics across 9 domains with spaced-repetition revisions, study session timer, problem logs, and an 84-day activity heatmap persisted in LocalStorage.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    repo: "https://github.com/keerthana2k7/DAS_MAP",
  },
  {
    slug: "tradehub",
    title: "TradeHub – Stock Trading Simulator",
    categories: ["Full-Stack Development", "Backend Development"],
    ownership: "Personal Repository (fusion-starter base)",
    status: "Prototype",
    summary:
      "Simulated stock trading platform featuring virtual portfolio tracking, watchlists, JWT authentication, Socket.IO simulated market updates, and PDF/CSV/Excel exports.",
    tech: ["TypeScript", "React", "Express", "Prisma", "PostgreSQL", "Socket.IO", "JWT"],
    repo: "https://github.com/keerthana2k7/Stock_trading_stimulator",
  },
  {
    slug: "smart-ventilation-system",
    title: "Smart Ventilation IoT System",
    categories: ["Full-Stack Development", "Backend Development"],
    ownership: "Collaborative Team Project",
    status: "Prototype",
    summary:
      "IoT ventilation monitoring backend and React dashboard with webhook ingestion, fan analytics, JWT authentication, Socket.IO updates, and MySQL storage.",
    tech: ["Node.js", "Express", "React", "MySQL", "Socket.IO", "Recharts"],
    repo: "https://github.com/keerthana2k7/smart-ventilation-system",
  },
  {
    slug: "inclusive-trip-designer",
    title: "Inclusive Trip Designer",
    categories: ["Full-Stack Development", "Backend Development"],
    ownership: "Collaborative Team Project",
    status: "In Progress (Phases 1–4)",
    summary:
      "Accessible travel planning platform implementing authentication, profiles, destinations, hotels, attractions, reviews, and trip endpoints with React 19, Express, and MongoDB.",
    tech: ["React 19", "Node.js", "Express", "MongoDB", "JWT"],
    repo: "https://github.com/keerthana2k7/Inclusive_Trip_project",
  },
  {
    slug: "attendance-management",
    title: "Attendance Management & Analysis",
    categories: ["AI/ML Applications", "Full-Stack Development"],
    ownership: "Personal Project",
    status: "Prototype",
    summary:
      "Flask-based student attendance monitoring system combining OpenCV, face_recognition, and YOLOv8 with professor and student dashboards, SQLite persistence, and analytics.",
    tech: ["Python", "Flask", "SQLAlchemy", "OpenCV", "YOLOv8", "SQLite"],
    repo: "https://github.com/keerthana2k7/Attendence_management_and_Analysis",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Backend Development",
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Flask", "JDBC", "REST APIs", "JWT"],
  },
  {
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "React.js", "Bootstrap"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    title: "Cloud Computing",
    items: ["AWS", "EC2", "S3", "RDS", "IAM", "VPC"],
  },
  {
    title: "DevOps and Developer Tools",
    items: ["Docker", "Git", "GitHub", "Maven", "JUnit 5", "IntelliJ IDEA", "VS Code", "DBeaver"],
  },
  {
    title: "Artificial Intelligence",
    items: ["Prompt Engineering", "LLMs", "NLP"],
  },
  {
    title: "Core Computer Science",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Problem-Solving"],
  },
];

export const COMMUNITY_EVENTS = [
  {
    slug: "sqlbuilder-epam-coimbatore",
    priority: true,
    title: "Java Meetup AI — SQLBuilder Presentation",
    role: "Presenter & Team Lead",
    organizer: "Tamil Nadu Java User Group and Bangalore Java User Group",
    venue: "EPAM Systems, Coimbatore",
    topics: ["Java", "SQLBuilder", "Open Source", "Team Leadership", "Live Demo"],
    summary:
      "Presented SQLBuilder, an open-source project developed under the Open Source Lab at Kongu Engineering College, alongside project partner Sindhu Dhanasekaran.",
    overview:
      "Presented SQLBuilder, an open-source project developed under the Open Source Lab at Kongu Engineering College, alongside my project partner Sindhu Dhanasekaran at EPAM Systems, Coimbatore.",
    contributionsHeading: "My Contributions",
    contributions: [
      "Selected as one of two presenters from an 11-member Open Source Lab team.",
      "Led preparation, scheduling, and task allocation within four days.",
      "Presented SQLBuilder to industry professionals.",
      "Faced an unexpected technical issue during the live demonstration.",
      "Resolved the issue with timely mentor support and successfully continued the presentation.",
      "Engaged in technical discussions and answered questions from industry professionals.",
      "Received a Book of Appreciation for our presentation.",
    ],
    recognition: {
      label: "Professional Recognition",
      title: "Book of Appreciation",
      detail:
        "Presented for delivering the SQLBuilder presentation alongside Sindhu Dhanasekaran at EPAM Systems, Coimbatore.",
    },
    sessions: [
      {
        speaker: "Samir Kamerkar",
        title: "Open-source development",
        topics: ["Open-source development"],
      },
      {
        speaker: "Dinesh Kumar Ilangovan",
        title: "Technical insights on Java and AI",
        topics: ["Java", "AI"],
      },
      {
        speaker: "Gireesh Punathil",
        title: "Industry perspectives on Java and AI",
        topics: ["Java", "AI", "Industry perspectives"],
      },
    ],
    mentorsHeading: "Mentors and Supporters",
    mentors: [
      "Hari Nikesh R",
      "Sathish Kumar Thiyagarajan",
      "Professor Geetha Elango",
      "Sindhu Dhanasekaran (Project partner)",
    ],
    learnings: [
      "Java and open-source development",
      "Technical presentation",
      "Team leadership",
      "Problem-solving",
      "Professional communication",
      "Handling unexpected technical challenges",
    ],
  },
  {
    slug: "tnjug-ken-fogel-interaction",
    priority: false,
    title: "Tamil Nadu JUG — Technical Interaction with Ken Fogel",
    role: "Participant & Contributor",
    organizer: "Tamil Nadu Java User Group",
    venue: null,
    topics: ["Java", "SQLBuilder", "Open Source", "Technical Feedback"],
    summary:
      "Participated in an interactive technical session with Ken Fogel, discussing Java, open-source development, and the SQLBuilder project.",
    overview:
      "Participated in an interactive technical session with Ken Fogel, discussing Java, open-source development, and our SQLBuilder project. The session provided valuable technical feedback, different perspectives, and insights into the importance of knowledge sharing.",
    contributionsHeading: "Key Highlights",
    contributions: [
      "Discussed SQLBuilder and its technical aspects.",
      "Received valuable technical feedback.",
      "Interacted with an experienced Java community member.",
      "Learned the importance of curiosity, open communication, and collaborative development.",
    ],
    mentorsHeading: "Mentors and Organizers",
    mentors: [
      "Sathish Kumar Thiyagarajan",
      "Rohan J",
      "Hari Nikesh R",
      "Anand Babu",
      "Geetha Elango",
    ],
    learnings: [
      "Java",
      "Open-source collaboration",
      "Technical communication",
      "Constructive feedback",
      "Community-driven learning",
    ],
  },
  {
    slug: "bangalore-jug-oracle",
    priority: false,
    title: "Bangalore Java User Group Meetup",
    role: "Attendee",
    organizer: "Bangalore Java User Group",
    venue: "Oracle Tech Hub, Bengaluru",
    topics: ["JVM Internals", "JEP 528", "JDK 25+", "PQC", "COH", "ZGC"],
    summary:
      "Attended the Bangalore Java User Group meetup to explore JVM internals, modern Java developments, application performance, and emerging JDK features.",
    overview:
      "Attended the Bangalore Java User Group meetup at Oracle Tech Hub, Bengaluru to explore JVM internals, modern Java developments, application performance, and emerging JDK features.",
    learningsNote: "Topics listed below were learned during the meetup sessions.",
    sessions: [
      {
        speaker: "Fairoz Matte",
        title: "JEP 528: Post-Mortem JVM Crash Analysis with jcmd",
        topics: [
          "JVM core dump analysis",
          "Post-mortem crash analysis",
          "Process revival approach",
          "HotSpot internals",
          "JVM serviceability",
          "Post-crash debugging",
        ],
      },
      {
        speaker: "Vaibhav Choudhary",
        title: "JDK 25+ and the Future of Java",
        topics: [
          "Post-Quantum Cryptography (PQC)",
          "Compact Object Headers (COH)",
          "Auto-Tunable Z Garbage Collector (ZGC)",
          "JVM performance optimization",
          "Memory efficiency",
          "Cloud infrastructure efficiency",
        ],
      },
    ],
    learnings: [
      "JVM architecture and internals",
      "Modern Java developments",
      "Garbage collection",
      "Application performance",
      "Security advancements",
      "Cloud infrastructure efficiency",
    ],
  },
  {
    slug: "tnjug-chennai-meetup",
    priority: false,
    title: "Tamil Nadu Java User Group — Chennai Meetup",
    role: "Attendee",
    organizer: "Tamil Nadu Java User Group",
    venue: "Chennai",
    topics: ["Ollama", "Local AI", "AI Cost Optimization", "AI in SDLC"],
    summary:
      "Attended technical sessions on local AI with Ollama, AI cost optimization, and AI integration in the software development life cycle.",
    overview:
      "Attended the Tamil Nadu Java User Group Chennai Meetup as a Computer Science and Engineering student from Kongu Engineering College. My interest in community-driven learning began when TN JUG conducted open-source sessions at our college, and attending the Chennai meetup continued that journey by learning directly from industry professionals.",
    sessions: [
      {
        speaker: "Sai Mounik",
        title: "Ollama, Local AI and AI Cost Optimization",
        topics: [
          "Ollama",
          "Running AI models locally",
          "Local AI infrastructure",
          "Cost-efficient AI solutions",
          "Reducing dependency on cloud services",
        ],
      },
      {
        speaker: "Ankireddy Polu",
        title: "AI in the Software Development Life Cycle",
        topics: [
          "AI-assisted software development",
          "AI integration into the SDLC",
          "Modern software engineering workflows",
          "AI-driven development practices",
        ],
      },
    ],
    acknowledgements:
      "Tamil Nadu Java User Group, the speakers, organizers, and Contentstack.",
    learnings: [
      "Local AI",
      "Generative AI",
      "AI cost optimization",
      "Software engineering",
      "Professional networking",
      "Community-driven learning",
    ],
  },
  {
    slug: "green-lab-inauguration",
    priority: false,
    title: "Green Lab Inauguration — Kongu Engineering College",
    role: "Green Lab Member & Award Recipient",
    organizer: "Open Source Lab and Tamil Nadu Java User Group",
    venue: "Kongu Engineering College",
    topics: ["Open Source", "Machine Learning", "Hardware & Software"],
    summary:
      "Participated in the Green Lab inauguration at Kongu Engineering College and received the Best Contributor Award – Open Source Lab.",
    overview:
      "Participated in the Green Lab inauguration at Kongu Engineering College, an initiative encouraging technical innovation, open-source contributions, and collaborative learning. The Green Lab was inaugurated by Jayasurya and Balasubramaniyan.",
    recognition: {
      label: "Special Recognition",
      title: "Best Contributor Award – Open Source Lab",
      detail:
        "Presented by Tamil Nadu Java User Group in collaboration with Kongu Engineering College, recognizing contributions to the open-source community.",
    },
    sessions: [
      {
        speaker: "Ram Prakash",
        title: "Evolution of Hardware",
        topics: [
          "Hardware advancements",
          "Evolution of computing hardware",
          "Technological innovation",
        ],
      },
      {
        speaker: "Thirumurugan",
        title: "Machine Learning",
        topics: [
          "Machine learning concepts",
          "Applications of machine learning",
          "Emerging AI technologies",
        ],
      },
      {
        speaker: "Vijayan",
        title: "Connecting Hardware and Software",
        topics: [
          "Hardware and software integration",
          "Relationship between computing systems and software applications",
        ],
      },
    ],
    learnings: [
      "Open-source development",
      "Machine learning",
      "Hardware and software integration",
      "Technical innovation",
      "Team collaboration",
      "Community-driven learning",
    ],
  },
];

export const LEADERSHIP_ROLES = [
  {
    title: "Tamil Nadu Java User Group (TN JUG)",
    org: "Developer Community",
    role: "Member",
    description:
      "Participating in Java meetups, technical discussions, open-source initiatives, and community-driven learning.",
  },
  {
    title: "Green Lab — Kongu Engineering College",
    org: "Kongu Engineering College",
    role: "Member",
    description:
      "Engaging in Green Lab initiatives, technical innovation, and collaborative learning.",
  },
  {
    title: "Innovation & Entrepreneurship Forum (IEF)",
    org: "Kongu Engineering College",
    role: "Single Point of Contact (SPOC)",
    description: null,
  },
  {
    title: "Computer Society of India (CSI)",
    org: "Professional Society",
    role: "Member",
    description: null,
  },
  {
    title: "National Service Scheme (NSS)",
    org: "Kongu Engineering College",
    role: "Volunteer",
    description: null,
  },
];

export const HONORS = [
  {
    slug: "best-contributor-open-source-lab",
    title: "Best Contributor Award – Open Source Lab",
    category: "Award",
    organizer: "Tamil Nadu Java User Group & Kongu Engineering College",
    date: "2025",
    summary:
      "Received during the Green Lab inauguration at Kongu Engineering College, presented by Tamil Nadu Java User Group in collaboration with Kongu Engineering College for contributions to the open-source community.",
    contribution:
      "Active open-source contributions, collaboration, and participation in Open Source Lab initiatives.",
  },
  {
    slug: "book-of-appreciation-sqlbuilder",
    title: "Book of Appreciation — SQLBuilder Presentation",
    category: "Professional Recognition",
    organizer: "EPAM Systems, Coimbatore (TN JUG & Bangalore JUG)",
    date: null,
    summary:
      "Received a Book of Appreciation for presenting the SQLBuilder open-source project alongside project partner Sindhu Dhanasekaran at Java Meetup AI, EPAM Systems, Coimbatore.",
    contribution:
      "Co-presented SQLBuilder as Presenter & Team Lead, leading preparation and task allocation across an 11-member Open Source Lab team within four days.",
  },
  {
    slug: "smart-india-hackathon-2025",
    title: "Smart India Hackathon 2025",
    category: "Pre-Finalist",
    organizer: "Smart India Hackathon (National Level)",
    date: "2025",
    summary:
      "Shortlisted as a Pre-Finalist in the national-level Smart India Hackathon 2025 from over 1,000+ entries.",
    contribution:
      "Collaborated within a student team to design, prototype, and present a solution for a national problem statement.",
  },
  {
    slug: "poc-ideathon-technofest-2026",
    title: "POC Ideathon – TechnoFest 2026",
    category: "Finalist",
    organizer: "TechnoFest 2026",
    date: "2026",
    summary:
      "Reached the finalist stage in the Proof-of-Concept Ideathon at TechnoFest 2026.",
    contribution: "Developed and pitched a working concept proposal as part of the finalist round.",
  },
  {
    slug: "internal-college-hackathon-2025",
    title: "Internal College Hackathon 2025",
    category: "Finalist",
    organizer: "Kongu Engineering College",
    date: "2025",
    summary:
      "Selected as a finalist in the Kongu Engineering College Internal Hackathon 2025.",
    contribution: "Built and presented a team software prototype within the hackathon sprint.",
  },
  {
    slug: "first-year-mini-hackathon-2025",
    title: "First-Year Mini Hackathon 2025",
    category: "Finalist",
    organizer: "Kongu Engineering College",
    date: "2025",
    summary:
      "Finalist in the First-Year Mini Hackathon 2025 with the MultiDrive web prototype.",
    contribution: "Built front-end and MySQL-backed web workflows under rapid hackathon deadlines.",
  },
  {
    slug: "hackfusion",
    title: "HackFusion",
    category: "Participation",
    organizer: "HackFusion Hackathon",
    date: null,
    summary: "Competed in the HackFusion hackathon.",
    contribution: "Team participation and rapid prototyping.",
  },
  {
    slug: "hackbuzz-24hr",
    title: "HackBuzz 24-Hour Hackathon",
    category: "Participation",
    organizer: "HackBuzz",
    date: null,
    summary: "Competed in the HackBuzz 24-Hour Hackathon.",
    contribution: "Intensive 24-hour team problem-solving and software prototyping.",
  },
];

export const CERTIFICATIONS = [
  {
    id: "aws-saa-c03",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    examCode: "SAA-C03",
    issued: "December 2026",
    featured: true,
    topics: [
      "Design Secure Architectures",
      "Design Resilient Architectures",
      "Design High-Performing Architectures",
      "Design Cost-Optimized Architectures",
    ],
    summary:
      "Industry-recognized AWS certification validating architectural knowledge across EC2, S3, RDS, IAM, VPC, security, resilience, performance, and cost optimization.",
  },
  {
    id: "hcl-ai-llm-python",
    title: "AI LLM Python",
    issuer: "HCLTech",
    examCode: null,
    issued: "August 2026",
    featured: false,
    topics: ["Python", "Large Language Models (LLMs)", "AI Workflows"],
    summary:
      "Certificate of completion for 45 hours of training on AI LLM Python conducted by HCLTech (February 2026 – May 2026; issued August 2026).",
  },
];

export const EDUCATION = [
  {
    institution: "Kongu Engineering College",
    degree: "B.E. Computer Science and Engineering",
    period: "2024 – 2028",
    graduation: "Expected Graduation: June 2028",
    cgpa: "8.00 / 10",
    activities: [
      "Open Source Lab — Best Contributor Award",
      "SPOC — Innovation & Entrepreneurship Forum",
      "Member — Computer Society of India (CSI)",
      "Volunteer — National Service Scheme (NSS)",
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: "why-robust-backend-systems-matter",
    title: "Why Robust Backend Systems Matter",
    category: "Backend Engineering",
    excerpt:
      "Lessons on OOP abstractions, relational database design, and reliability drawn from academic projects and backend internship work.",
    content: [
      "From building time-slot meal ordering in the Smart Canteen System to reviewing and debugging Java codebases during my completed internship at Zoho Corporation, I learned that clean OOP abstractions and well-normalized relational schemas are the backbone of reliable software.",
      "Good backend engineering is often invisible when everything works: predictable API contracts, clear validation boundaries, parameterized queries, and thoughtful error handling keep systems easy to maintain and debug under pressure.",
    ],
  },
  {
    slug: "power-of-open-source-and-giving-back",
    title: "The Power of Open Source & Giving Back",
    category: "Technical Community and Learning Experiences",
    excerpt:
      "How contributing to TNEBooks and engaging with Tamil Nadu Java User Group shaped my approach to collaborative software engineering.",
    content: [
      "Contributing to TNEBooks educational initiatives and engaging with the Tamil Nadu Java User Group (TN JUG) taught me that software thrives through collaboration.",
      "Preparing presentations, allocating tasks across an 11-member Open Source Lab team, and presenting educational technology to public stakeholders reinforced the value of building software that serves real communities.",
    ],
  },
  {
    slug: "algorithmic-thinking-as-a-discipline",
    title: "Algorithmic Thinking as a Problem-Solving Discipline",
    category: "Data Structures and Algorithms",
    excerpt:
      "Why practicing data structures and algorithms improves everyday architecture decisions, not just coding interviews.",
    content: [
      "Mastering Data Structures and Algorithms shapes how you reason under complexity. Structuring clean state transitions and evaluating time-space trade-offs turns tangled requirements into modular, maintainable logic.",
      "Even in CRUD-heavy systems, understanding indexing, pagination, hash lookups, and queue structures directly improves responsiveness and clarity.",
    ],
  },
  {
    slug: "sprint-lessons-from-hackathons",
    title: "Sprint Lessons from Hackathons to Production",
    category: "Software Engineering",
    excerpt:
      "Takeaways from collaborating under time constraints during Smart India Hackathon 2025 and college hackathons.",
    content: [
      "Competing as a Smart India Hackathon 2025 Pre-Finalist among 1,000+ national entries showed me the value of scoping tightly, communicating clearly across roles, and focusing on solving a real problem rather than over-engineering features.",
      "Those habits carry directly into longer-running software projects where incremental, well-tested milestones matter far more than flashy prototypes.",
    ],
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Backend Engineering",
  "Technical Community and Learning Experiences",
  "Data Structures and Algorithms",
  "Software Engineering",
];
