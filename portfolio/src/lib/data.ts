export const personal = {
  name: "Mohamed Faazil",
  firstName: "MOHAMED",
  lastName: "FAAZIL",
  title: "AI & Data Science Engineer",
  email: "faazil3468@gmail.com",
  phone: "+91 73972 80782",
  location: "Chennai, Tamil Nadu, India",
  pincode: "600073",
  resumeUrl: "/Mohamed-Faazil-Resume.pdf",
  photo: "/faazil.jpg",
  bio: "Passionate AI Engineer focused on LLMs, RAG, Cloud Computing, Machine Learning, Full-Stack Development, and Intelligent Automation. I build intelligent, scalable, real-world systems that fuse AI, cloud, and the web.",
  summary:
    "Aspiring AI & Data Science engineer pursuing a B.Tech in Artificial Intelligence and Data Science at B.S. Abdur Rahman Crescent Institute of Science & Technology (Expected June 2026). Hands-on experience as a Full-Stack Trainee at SLA Institute and as an ERP Administrator Intern at InTWO Cloud Pvt Ltd — working with Dynamics 365, Azure, SQL, and the Power Platform. I love turning research-grade AI into production-ready products.",
  socials: {
    github: "https://github.com/Faazil-zainab",
    linkedin: "https://www.linkedin.com/in/mohamed-faazil-ab31012ba",
    email: "mailto:faazil3468@gmail.com",
  },
} as const;

export const roles = [
  "AI Engineer",
  "Generative AI Developer",
  "Full-Stack Developer",
  "Machine Learning Engineer",
  "Cloud & Azure Enthusiast",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
};

export const stats: Stat[] = [
  { label: "Projects Completed", value: 7, suffix: "+", icon: "Rocket" },
  { label: "Internships", value: 1, suffix: "", icon: "Briefcase" },
  { label: "Certifications", value: 5, suffix: "", icon: "Award" },
  { label: "Technologies", value: 30, suffix: "+", icon: "Cpu" },
  { label: "GitHub Repositories", value: 12, suffix: "+", icon: "Github" },
];

export type TimelineItem = {
  title: string;
  org: string;
  location: string;
  period: string;
  detail: string;
};

export const education: TimelineItem[] = [
  {
    title: "B.Tech — Artificial Intelligence & Data Science",
    org: "B.S. Abdur Rahman Crescent Institute of Science & Technology",
    location: "Chennai, Tamil Nadu",
    period: "2022 — 2026 · Expected June 2026",
    detail:
      "Specialising in Machine Learning, Deep Learning, NLP, Generative AI and Cloud Computing, with a strong focus on production-grade AI systems.",
  },
  {
    title: "Higher Secondary Certificate (12th Grade)",
    org: "Zion Matriculation Higher Secondary School",
    location: "Sembakkam, Chennai",
    period: "2021 — 2022",
    detail:
      "Computer Science stream — built early foundations in programming and mathematics.",
  },
  {
    title: "Secondary School Leaving Certificate (10th Grade)",
    org: "Zion Matriculation Higher Secondary School",
    location: "Sembakkam, Chennai",
    period: "2019 — 2020",
    detail: "Completed schooling with distinction in science and mathematics.",
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    role: "ERP Administrator Intern",
    company: "InTWO Cloud Pvt Ltd",
    location: "Bengaluru, India",
    period: "Jun 2025 — Jul 2025",
    bullets: [
      "Administered Microsoft Dynamics 365 (D365) ERP environments and managed environment lifecycle operations.",
      "Assisted with Azure cloud administration, monitoring, and system health activities.",
      "Executed SQL queries for data warehousing, validation, and advanced troubleshooting.",
      "Automated business processes using the Power Platform and delivered daily technical support.",
    ],
    tech: [
      "Microsoft Dynamics 365",
      "Azure Administration",
      "SQL",
      "Power Platform",
      "ERP Management",
      "Technical Support",
    ],
  },
  {
    role: "Full-Stack Developer Trainee",
    company: "SLA Institute",
    location: "Navalur, Chennai",
    period: "5-Month Program",
    bullets: [
      "Completed an intensive Python full-stack development program covering frontend, backend and databases.",
      "Built end-to-end web applications with React, Flask/Django and relational databases.",
      "Practised clean architecture, REST API design and version control with Git & GitHub.",
    ],
    tech: ["Python", "React", "Flask", "Django", "MySQL", "Git"],
  },
];

export type SkillCategory = {
  name: string;
  icon: string;
  color: "primary" | "secondary" | "accent";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming",
    icon: "Code2",
    color: "primary",
    skills: ["Python", "JavaScript", "HTML", "R"],
  },
  {
    name: "Backend",
    icon: "Server",
    color: "secondary",
    skills: ["FastAPI", "Flask", "Django"],
  },
  {
    name: "Frontend",
    icon: "LayoutDashboard",
    color: "accent",
    skills: ["React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: "Database",
    icon: "Database",
    color: "primary",
    skills: ["MySQL", "MongoDB", "SQL", "Snowflake"],
  },
  {
    name: "Cloud",
    icon: "Cloud",
    color: "secondary",
    skills: ["Microsoft Azure", "Oracle Cloud", "Redshift"],
  },
  {
    name: "Artificial Intelligence",
    icon: "BrainCircuit",
    color: "accent",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
      "Generative AI",
      "LLM",
      "RAG",
      "Whisper",
      "OpenCV",
      "Power BI",
    ],
  },
  {
    name: "Developer Tools",
    icon: "Wrench",
    color: "primary",
    skills: ["Git", "GitHub", "VS Code", "Docker"],
  },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  category: string;
  github?: string;
  demo?: string;
  accent: "primary" | "secondary" | "accent";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "resume-ai",
    title: "AI Resume Screening & Interview Assistant",
    tagline: "Intelligent hiring co-pilot",
    description:
      "An LLM-powered platform that screens résumés against job descriptions using RAG, ranks candidates, and conducts adaptive AI interviews with real-time scoring and feedback.",
    tech: ["LLM", "RAG", "FastAPI", "React"],
    category: "Generative AI",
    github: "https://github.com/Faazil-zainab",
    accent: "primary",
    featured: true,
  },
  {
    id: "support-ai",
    title: "Customer Support AI",
    tagline: "Context-aware support agent",
    description:
      "A retrieval-augmented support assistant that grounds answers in a company knowledge base via a vector database, delivering accurate, citation-backed responses around the clock.",
    tech: ["LLM", "Vector Database", "RAG", "OpenAI"],
    category: "Generative AI",
    github: "https://github.com/Faazil-zainab",
    accent: "secondary",
    featured: true,
  },
  {
    id: "atras",
    title: "ATRAS — AI Automated Video Generation",
    tagline: "Multimodal short-form video engine",
    description:
      "An automated video editing system performing silence removal, caption generation, scene detection and beat-sync editing using VAD, CNN scene analysis and Whisper/wav2vec2 ASR.",
    tech: ["Whisper", "OpenCV", "PyTorch", "CNN"],
    category: "Computer Vision",
    github: "https://github.com/Faazil-zainab",
    accent: "accent",
    featured: true,
  },
  {
    id: "comicverse",
    title: "ComicVerseAI",
    tagline: "AI comic translation pipeline",
    description:
      "An end-to-end deep-learning pipeline that performs OCR on comic panels and translates dialogue across languages while preserving layout, powered by a FastAPI backend.",
    tech: ["OCR", "Translation", "FastAPI", "Deep Learning"],
    category: "Deep Learning",
    github: "https://github.com/Faazil-zainab",
    accent: "primary",
  },
  {
    id: "quezy",
    title: "QUEZY — Healthcare Queue Prediction",
    tagline: "AI-based hospital queue system",
    description:
      "A healthcare appointment platform with ML-driven waiting-time prediction, doctor recommendation, live queue tracking, an integrated chatbot and secure authentication.",
    tech: ["Machine Learning", "Flask", "Snowflake", "JavaScript"],
    category: "Machine Learning",
    github: "https://github.com/Faazil-zainab/quezy-backend",
    accent: "secondary",
  },
  {
    id: "irrigation",
    title: "AI Smart Irrigation System",
    tagline: "GenAI for precision farming",
    description:
      "A full-stack precision-agriculture system that predicts crop water requirements and provides Generative-AI farming insights with real-time alerts and monitoring.",
    tech: ["React", "FastAPI", "Generative AI", "Machine Learning"],
    category: "Generative AI",
    github:
      "https://github.com/Faazil-zainab/AI-Smart-irrigation-sytem-using-GenAI",
    accent: "accent",
  },
  {
    id: "asteroid",
    title: "3D Asteroid Tracker & Prediction",
    tagline: "Real-time space telemetry",
    description:
      "An interactive 3D asteroid tracking and simulation system with trajectory prediction, impact-risk analysis and a live telemetry dashboard built on Three.js and FastAPI.",
    tech: ["Three.js", "FastAPI", "AI Prediction"],
    category: "Data Science",
    github: "https://github.com/Faazil-zainab",
    accent: "primary",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  detail: string;
  icon: string;
  color: "primary" | "secondary" | "accent";
};

export const certifications: Certification[] = [
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle",
    detail:
      "Foundations of AI, Machine Learning, LLMs and Oracle Cloud Infrastructure AI services.",
    icon: "Cloud",
    color: "primary",
  },
  {
    title: "HTML, CSS, JavaScript & MongoDB",
    issuer: "Certification Program",
    detail:
      "Full-stack web fundamentals — responsive frontend development with a MongoDB backend.",
    icon: "Code2",
    color: "secondary",
  },
  {
    title: "PHP & MySQL Certification",
    issuer: "Certification Program",
    detail: "Server-side scripting with PHP and relational data with MySQL.",
    icon: "Database",
    color: "accent",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Certification Program",
    detail: "Core frontend craft — HTML, CSS and responsive JavaScript UIs.",
    icon: "LayoutDashboard",
    color: "primary",
  },
  {
    title: "Python Full-Stack Certification",
    issuer: "SLA Institute, Navalur",
    detail:
      "Five-month intensive covering Python, web frameworks, databases and deployment.",
    icon: "Boxes",
    color: "secondary",
  },
];
