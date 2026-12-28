export const PROFILE = {
  name: "Keerthana R",
  shortRole: "AWS SAA-C03 • Java & Full-Stack",
  headline:
    "CSE Undergraduate | AWS Certified Solutions Architect – Associate | Java & Full-Stack Developer",
  statusNote:
    "B.E. Computer Science and Engineering undergraduate • Expected June 2028",
  location: "Tamil Nadu, India",
  email: "keerthana.rajvanitha@gmail.com",
  github: "https://github.com/keerthana2k7",
  linkedin: "https://www.linkedin.com/in/keerthana-rajendran357",
  hackerrank: "https://www.hackerrank.com/profile/keerthana_rajva1",
  geeksforgeeks: "https://www.geeksforgeeks.org/profile/keerthanarfp0j",
  summary:
    "Computer Science and Engineering undergraduate at Kongu Engineering College (CGPA 8.00/10, expected June 2028) and AWS Certified Solutions Architect – Associate (SAA-C03) with completed internships in Java backend engineering at Zoho Corporation (6 months) and AI Prompt Engineering at Virdhi Tech Lab Pvt. Ltd. Builds backend, full-stack, and cloud-ready applications grounded in OOP, DBMS, and Data Structures & Algorithms.",
};

export const EDUCATION = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "Kongu Engineering College",
    cgpa: "8.00 / 10",
    graduation: "Expected Graduation: June 2028",
  },
];

export const INTERNSHIPS = [
  {
    id: "zoho",
    company: "Zoho Corporation",
    role: "Java Backend Intern",
    duration: "Dec 2025 – May 2026",
    status: "Completed",
    bullets: [
      "Reviewed and updated Java codebases with backend engineers on the Technical Staff team, applying OOP design principles to internal systems.",
      "Diagnosed and resolved backend issues in a production environment; earned a \"good\" internship performance rating.",
    ],
  },
  {
    id: "virdhi",
    company: "Virdhi Tech Lab Pvt. Ltd.",
    role: "AI Prompt Engineering Intern",
    duration: "Jun 2026 – Jul 2026",
    status: "Completed",
    bullets: [
      "Designed, tested and refined prompts, evaluating AI outputs for accuracy, relevance and alignment with user-focused project requirements.",
      "Transferred project knowledge to two new interns and collaborated with the team, gaining hands-on UI/UX design exposure.",
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "educloud",
    title: "EduCloud – Student Management System",
    category: "Full-Stack • Java Backend • Security",
    status: "In Progress",
    statusDetail: "Modules 1–7 complete; Docker configs added; AWS deployment planned",
    ownership: "Personal Project",
    accent: "#38bdf8",
    description:
      "Role-based Student Management System across Administrator, Faculty, and Student workspaces, built with Spring Boot 3.5.16, Spring Security 6, MySQL 8 / Flyway, and a React 18 + Vite + Tailwind CSS frontend.",
    tech: [
      "Java 21",
      "Spring Boot 3.5.16",
      "Spring Security 6",
      "Spring Data JPA",
      "MySQL 8",
      "Flyway",
      "JWT",
      "React 18",
      "Vite 6",
      "Tailwind CSS",
      "Docker (config)",
      "JUnit 5",
    ],
    features: [
      "14 REST controllers (78 endpoint mappings) with pagination and RBAC / IDOR ownership checks",
      "16-table normalized MySQL 8 schema managed with Flyway migrations (V1–V3 prod; V99 dev-only seed)",
      "JWT access tokens, SHA-256-hashed rotating refresh tokens in HttpOnly cookies, double-submit CSRF protection, and sliding-window login rate limiting",
      "Attendance tracking, examinations, weighted 10-point CBCS grading (SGPA/CGPA), announcements, magic-byte-validated document uploads (local storage), formula-safe CSV exports, and audit logs",
      "Admin, Faculty, and Student React 18 dashboards wired to REST APIs with Recharts visualizations",
      "29 JUnit 5 tests across 8 classes (H2 MySQL mode); Docker, Nginx, and Compose configs added",
    ],
    planned:
      "AWS deployment (EC2, RDS, S3, CloudWatch), AWS SDK v2 wiring for S3StorageService, deployment CI/CD, live Docker Compose verification, and Testcontainers/Vitest suites.",
    repo: "https://github.com/keerthana2k7/EduCloud",
    live: null,
  },
  {
    id: "rvks",
    title: "RVKS – Farm Management System",
    category: "Full-Stack • PWA • Operations",
    status: "Completed",
    statusDetail: "Docker-ready Flask + SQLite PWA",
    ownership: "Personal Project",
    accent: "#10b981",
    description:
      "Practical poultry farm and on-farm feed mill operations platform built with Python, Flask, JavaScript, and SQLite, featuring offline-first field capture and security-hardened single-owner access.",
    tech: [
      "Python",
      "Flask",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SQLite",
      "Docker",
      "Docker Compose",
      "PWA",
      "IndexedDB",
      "Chart.js",
    ],
    features: [
      "Flock inventory and mortality ledger with database check constraints, egg production and sales tracking, and 14-day trend charts",
      "Self-formulated feed milling with ingredient shortage prevention, raw material deals, supplier tracking, worker attendance, payroll, and financial reporting",
      "IndexedDB-based offline capture and background sync (/api/sync) as an installable Progressive Web App",
      "Single-role Admin/Owner auth with salted scrypt hashing, CSRF tokens, brute-force rate limiting, CSP, audit logging, and formula-safe CSV exports",
      "Docker Compose setup (Gunicorn, non-root user) and 31 automated tests (12 API, 5 farm logic, 14 security)",
    ],
    planned: null,
    repo: "https://github.com/keerthana2k7/RVKS_WEB",
    live: null,
  },
  {
    id: "smart-canteen",
    title: "Smart Canteen System",
    category: "Java Desktop • Database",
    status: "Completed",
    statusDetail: "Java Swing + Console + MySQL",
    ownership: "Personal Project",
    accent: "#f59e0b",
    description:
      "College canteen desktop and console application using Java, Java Swing, JDBC, and MySQL for time-slotted meal pre-ordering, order lifecycle management, inventory control, and sales analysis.",
    tech: ["Java", "Java Swing", "JDBC", "MySQL", "OOP"],
    features: [
      "Separate student and administrator interfaces (Swing GUI and console entry point) for menu browsing, ordering, and management",
      "Time-slot meal pre-ordering (30-minute intervals), cart handling, order cancellation, and status tracking",
      "OOP domain modeling (MenuItem, Order, Payment) and JDBC PreparedStatement persistence",
      "Stock-guarded inventory updates and sales analysis backed by a relational MySQL schema",
    ],
    planned: null,
    repo: "https://github.com/keerthana2k7/Smart-Canteen-System",
    live: null,
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: "devtrack",
    title: "DevTrack (DAS_MAP) – DSA & Full-Stack Roadmap Tracker",
    category: "Frontend • TypeScript",
    status: "Completed",
    ownership: "Personal Project",
    description:
      "Interactive learning dashboard built with React 19, TypeScript, Vite, Tailwind CSS, and Recharts for tracking 344 roadmap topics, spaced-repetition revisions, study sessions, DSA problem logs, and an 84-day activity heatmap using LocalStorage persistence.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    repo: "https://github.com/keerthana2k7/DAS_MAP",
  },
  {
    id: "tradehub",
    title: "TradeHub – Stock Trading Simulator",
    category: "Full-Stack • Real-Time",
    status: "Full-Stack Project",
    ownership: "Personal Project",
    description:
      "Simulated stock trading platform with virtual trading, portfolio holdings, watchlists, JWT authentication, simulated live market updates via Socket.IO, and PDF/CSV/Excel exports.",
    tech: ["TypeScript", "React", "Express", "Prisma", "PostgreSQL", "Socket.IO", "JWT"],
    repo: "https://github.com/keerthana2k7/Stock_trading_stimulator",
  },
  {
    id: "smart-ventilation",
    title: "Smart Ventilation IoT System",
    category: "Full-Stack • IoT",
    status: "Prototype",
    ownership: "Collaborative Team Repository",
    description:
      "IoT ventilation monitoring backend and React dashboard featuring webhook ingestion routes, fan analytics, JWT authentication, Socket.IO updates, and MySQL persistence.",
    tech: ["Node.js", "Express", "React", "MySQL", "Socket.IO", "Recharts"],
    repo: "https://github.com/keerthana2k7/smart-ventilation-system",
  },
  {
    id: "inclusive-trip",
    title: "Inclusive Trip Designer",
    category: "Full-Stack • Accessibility",
    status: "In Progress (Phases 1–4)",
    ownership: "Collaborative Project (PR contributions)",
    description:
      "Accessible travel planning platform implementing authentication, user profiles, destinations, hotels, attractions, reviews, and trip endpoints with React 19, Express, and MongoDB.",
    tech: ["React 19", "Node.js", "Express", "MongoDB", "JWT"],
    repo: "https://github.com/keerthana2k7/Inclusive_Trip_project",
  },
  {
    id: "attendance",
    title: "Attendance Management & Analysis",
    category: "Python • Computer Vision",
    status: "Prototype",
    ownership: "Personal Project",
    description:
      "Flask-based student attendance monitoring system combining OpenCV, face_recognition, and YOLOv8 with professor/student dashboards, SQLite storage, and attendance analytics.",
    tech: ["Python", "Flask", "SQLAlchemy", "OpenCV", "YOLOv8", "SQLite"],
    repo: "https://github.com/keerthana2k7/Attendence_management_and_Analysis",
  },
  {
    id: "multidrive",
    title: "MultiDrive (Mini-Hackathon)",
    category: "Hackathon • Web",
    status: "Prototype",
    ownership: "Hackathon Project",
    description:
      "Multi-service web prototype built for the First-Year Mini Hackathon using HTML, CSS, Bootstrap, JavaScript, PHP, and MySQL.",
    tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    repo: "https://github.com/keerthana2k7/mini-hackathon",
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
    type: "Industry Certification",
    description:
      "Validated competency across designing secure, resilient, high-performing, and cost-optimized architectures on AWS.",
  },
  {
    id: "hcl-ai-llm-python",
    title: "AI LLM Python",
    issuer: "HCLTech",
    examCode: null,
    issued: "August 2026",
    featured: false,
    type: "Professional Training Certificate",
    description:
      "Certificate of completion for 45 hours of training on AI LLM Python conducted by HCLTech (February 2026 – May 2026; issued 20 August 2026).",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Backend Development",
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Flask",
      "JDBC",
      "REST APIs",
      "JWT",
    ],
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
    items: ["AWS (EC2, S3, RDS, IAM, VPC)"],
  },
  {
    title: "DevOps and Developer Tools",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Maven",
      "JUnit 5",
      "IntelliJ IDEA",
      "VS Code",
      "DBeaver",
    ],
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

export const ACHIEVEMENTS = {
  awards: [
    {
      title: "Best Contributor Award — Open Source Lab",
      org: "Tamil Nadu Java User Group & Kongu Engineering College",
      label: "Award",
    },
  ],
  finalists: [
    {
      title: "Smart India Hackathon 2025",
      org: "National level; 1,000+ entries",
      label: "Pre-Finalist",
    },
    {
      title: "POC Ideathon – TechnoFest 2026",
      org: "Ideathon Competition",
      label: "Finalist",
    },
    {
      title: "Internal College Hackathon 2025",
      org: "Kongu Engineering College",
      label: "Finalist",
    },
    {
      title: "First-Year Mini Hackathon 2025",
      org: "Kongu Engineering College",
      label: "Finalist",
    },
  ],
  participation: [
    {
      title: "HackFusion",
      org: "Hackathon Participation",
      label: "Participant",
    },
    {
      title: "HackBuzz 24-Hour Hackathon",
      org: "24-Hour Hackathon Participation",
      label: "Participant",
    },
  ],
};

export const COMMUNITY_AND_LEADERSHIP = [
  {
    title: "Presenter & Team Lead — Tamil Nadu Java User Group",
    org: "EPAM Systems, Coimbatore",
    role: "Presenter & Team Lead",
    description:
      "One of two presenters chosen from an 11-member Open Source Lab team; led preparation and task allocation within four days.",
  },
  {
    title: "Open-Source Contributor & Presenter — TNEBooks",
    org: "Educational Technology Initiative",
    role: "Contributor & Presenter",
    description:
      "Contributed to the TNEBooks open-source educational technology project and presented it to the Hon'ble Erode District Collector.",
  },
  {
    title: "Bangalore Java User Group",
    org: "Oracle Tech Hub",
    role: "Attendee",
    description:
      "Participated in sessions covering JDK 25+, JVM, post-quantum cryptography, and ZGC.",
  },
  {
    title: "TN JUG Chennai",
    org: "Tamil Nadu Java User Group",
    role: "Attendee",
    description:
      "Participated in technical sessions exploring Ollama and local AI workflows.",
  },
  {
    title: "Green Lab Inauguration",
    org: "Kongu Engineering College",
    role: "Attendee",
    description:
      "Attended the Green Lab inauguration featuring ML and hardware initiatives.",
  },
  {
    title: "Innovation & Entrepreneurship Forum",
    org: "Kongu Engineering College",
    role: "SPOC",
    description:
      "Single Point of Contact supporting student innovation and entrepreneurship activities.",
  },
  {
    title: "Computer Society of India (CSI)",
    org: "Professional Society",
    role: "Member",
    description: "Student member of the Computer Society of India.",
  },
  {
    title: "National Service Scheme (NSS)",
    org: "Kongu Engineering College",
    role: "Volunteer",
    description: "Active NSS volunteer contributing to community outreach.",
  },
];
