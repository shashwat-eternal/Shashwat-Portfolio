// lib/data.ts
// Single source of truth for all portfolio content.
// Sourced and professionally rewritten from Shashwat Shukla's resume + GitHub profile.

export const profile = {
  name: "Shashwat Shukla",
  initials: "SS",
  role: "Software Developer & Data Analyst",
  tagline:
    "I build software and turn raw, messy data into decisions people can act on — with Java, Python, SQL, JavaScript, and dashboards that don't need a manual.",
  location: "Lucknow, India",
  email: "shashwatshukklla@gmail.com",
  phone: "+91-8881200939",
  github: "https://github.com/shashwat-eternal",
  linkedin: "https://www.linkedin.com/in/shashwat-shukla-8ab86a381",
  resumeUrl: "/Shashwat_Shukla_Resume.pdf",
  availability: "Open to Software Developer, Python Developer, Data Analyst & BI roles",
};

export const about = {
  heading: "About",
  paragraphs: [
    "I'm a Computer Science undergraduate at AKTU, Lucknow, wrapping up my B.Tech in 2027, with a focus that keeps circling back to one question: what is this data — or this system — actually telling us?",
    "My work sits across software development and analytics — strong data structures and algorithms fundamentals in Java, full CRUD applications in Python and SQL, front-end basics in HTML, CSS, and JavaScript, and Power BI / Excel to make the output legible to someone who isn't going to read the code. I care as much about a normalized schema and a clean algorithm as I do about a dashboard that a non-technical stakeholder can understand in ten seconds.",
    "Outside of coursework, I've been sharpening fundamentals — 150+ DSA problems solved in Java, a Google Data Analytics certification, and simulations with Deloitte and Tata Group that mirror real business analytics work. I'm looking for a team where I can keep doing both: build the system and explain what it means.",
  ],
  stats: [
    { label: "DSA Problems Solved", value: "150+" },
    { label: "Projects Shipped", value: "4" },
    { label: "Certifications", value: "3" },
    { label: "Graduating", value: "2027" },
  ],
};

export type SkillGroup = {
  category: string;
  query: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Data Structures & Algorithms",
    query: "SELECT * FROM skills WHERE domain = 'dsa'",
    skills: [
      { name: "DSA in Java", level: 88 },
      { name: "Object-Oriented Programming", level: 85 },
      { name: "Problem Solving (150+ solved)", level: 87 },
      { name: "DBMS & Operating Systems", level: 82 },
    ],
  },
  {
    category: "Programming Languages",
    query: "SELECT * FROM skills WHERE domain = 'languages'",
    skills: [
      { name: "Java", level: 85 },
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 78 },
      { name: "HTML / CSS", level: 80 },
      { name: "C++", level: 75 },
    ],
  },
  {
    category: "Data & Reporting",
    query: "SELECT * FROM skills WHERE domain = 'data'",
    skills: [
      { name: "SQL", level: 88 },
      { name: "Python (Pandas, NumPy)", level: 90 },
      { name: "Advanced MS Excel", level: 85 },
      { name: "Data Cleaning & Validation", level: 88 },
      { name: "Data Visualization", level: 86 },
    ],
  },
  {
    category: "Business Intelligence & Tools",
    query: "SELECT * FROM skills WHERE domain = 'bi_tools'",
    skills: [
      { name: "Power BI", level: 87 },
      { name: "Dashboard Development", level: 88 },
      { name: "Git & GitHub", level: 86 },
      { name: "REST APIs", level: 80 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  period: string;
  stack: string[];
  summary: string;
  bullets: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "sales-dashboard",
    title: "Sales Dashboard",
    period: "Jan 2026 – Feb 2026",
    stack: ["Power BI", "Excel", "DAX"],
    summary:
      "An interactive Power BI dashboard that turns raw sales exports into a decision-making tool for revenue, customer behavior, and KPIs.",
    bullets: [
      "Built an interactive Power BI dashboard analyzing sales performance, revenue trends, customer behavior, and KPIs.",
      "Performed data cleaning, transformation, and validation in Excel ahead of modeling.",
      "Designed KPI-driven visualizations and reports to support data-driven decision making.",
    ],
    featured: true,
  },
  {
    id: "student-management-system",
    title: "Student Management System",
    period: "Sep 2025 – Nov 2025",
    stack: ["Python", "SQL"],
    summary:
      "A database-driven system for managing student records, built around a normalized schema and efficient query patterns.",
    bullets: [
      "Developed a database-driven Student Management System using Python and SQL.",
      "Implemented full CRUD operations and optimized SQL queries for efficient data retrieval.",
      "Designed relational database schemas ensuring data integrity and normalization.",
    ],
    href: "https://github.com/shashwat-eternal",
    featured: true,
  },
  {
    id: "weather-app",
    title: "Weather Application",
    period: "Mar 2025 – Apr 2025",
    stack: ["Python", "REST APIs"],
    summary:
      "A real-time weather forecasting app that pulls live conditions through a public API and handles bad input gracefully.",
    bullets: [
      "Developed a real-time weather forecasting application using REST APIs.",
      "Integrated APIs to retrieve temperature, humidity, and weather conditions.",
      "Implemented exception handling and input validation to improve reliability.",
    ],
    href: "https://github.com/shashwat-eternal/weather-dashboard",
  },
  {
    id: "sync-in-music-player",
    title: "Sync In — Music Player",
    period: "Personal Project",
    stack: ["JavaScript", "Node.js"],
    summary:
      "A sleek, responsive web music player with a Node.js backend that streams full-length, high-quality tracks.",
    bullets: [
      "Built a responsive front-end music player interface in JavaScript.",
      "Implemented a Node.js backend to stream full-length, high-quality audio tracks.",
      "Focused on smooth playback controls and a clean, distraction-free listening UI.",
    ],
    href: "https://github.com/shashwat-eternal/Sync-in-Music-Player",
  },
];

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "learnovate",
    role: "Python Development Trainee",
    org: "Learnovate Pvt. Ltd.",
    period: "Apr 2025 – Jun 2025",
    summary: "Python, SQL, Git, GitHub",
    bullets: [
      "Developed hands-on expertise in Python programming, OOP, SQL, and database management.",
      "Built applications involving CRUD operations, API integration, data processing, and problem solving.",
      "Worked with Git, GitHub, debugging techniques, and software development best practices.",
    ],
  },
];

export type EducationItem = {
  id: string;
  degree: string;
  org: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    id: "aktu",
    degree: "Bachelor of Technology (B.Tech.) in Computer Science and Engineering",
    org: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    period: "Expected 2027",
    detail: "Relevant coursework: DBMS, DSA, Operating Systems, Computer Networks, OOP.",
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  period: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google — Coursera",
    period: "Jun 2025",
    detail: "Data cleaning, SQL, R, Tableau, data visualization, and business storytelling.",
  },
  {
    id: "tata-data-viz",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group — Forage Virtual Experience",
    period: "Apr 2026",
    detail: "Developed business-focused visualizations and reports.",
  },
  {
    id: "deloitte-analytics",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte — Forage Virtual Experience",
    period: "Apr 2026",
    detail: "Analyzed datasets to identify patterns, trends, and business insights.",
  },
];

export const achievements = [
  {
    id: "dsa",
    title: "150+ DSA Problems Solved in Java",
    detail: "Consistent practice across arrays, trees, graphs, and dynamic programming.",
  },
  {
    id: "simulations",
    title: "Two Corporate Job Simulations",
    detail: "Completed Deloitte and Tata Group virtual experience programs in applied analytics.",
  },
  {
    id: "cert",
    title: "Google-Certified Data Analyst",
    detail: "Professional Certificate covering the full analytics workflow, from cleaning to storytelling.",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
