export type ProjectStatus = 'Completed' | 'In Development' | 'Planned';

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  discipline: string;
  status: ProjectStatus;
  year: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  figureCaption: string;
  overview: string;
  motivation: string;
  contribution: string;
  features: {
    label: string;
    state: 'Completed' | 'In Development' | 'Planned';
  }[];
  stack: string[];
  architecture: string;
  architectureSteps?: string[];
  challenges: string;
  tradeoffs: string;
  liveUrl?: string;
  repoUrl?: string;
  verificationNote?: string;
}

export interface PracticePillar {
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  index: string;
  role: string;
  organisation: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

export interface CertificationItem {
  issuer: string;
  title: string;
  date?: string;
}

export interface OrbitSkill {
  id: string;
  name: string;
  ring: 1 | 2 | 3; // 1 = Frontend, 2 = Backend & APIs, 3 = AI & Data
  category: 'Frontend' | 'Backend & APIs' | 'AI & Data';
  angleOffset: number; // degrees
  size: number; // planet visual size in px
  accent: string; // subtle rim / ring color inside palette
  summary: string;
  usedIn: string[];
  relatedProjectId?: string;
}

export interface ToolboxGroup {
  category: string;
  description: string;
  items: string[];
}

export const RESUME_PDF_URL =
  '/assets/aistudio/Umar_Fadahunsi_Resume-2_b617f6b4.pdf';

export const IDENTITY = {
  name: 'Umar Fadahunsi',
  shortMark: 'UF',
  role: 'Frontend & Software Engineer',
  headline: 'Building digital products where engineering meets experience.',
  description:
    'Frontend & Software Engineer crafting responsive web apps, REST APIs, and full-stack products with React, Next.js, TypeScript, Java, and Python.',
  summaryLong:
    'Focused on maintainable architecture, reliable API integration, and practical user experiences.',
  location: 'Lagos, Nigeria',
  availability: 'Open to Remote',
  phone: '+234 701 707 8692',
  email: 'manchesterchampsuefa@gmail.com',
  emailVerified: true,
  githubUrl: 'https://github.com/Hay-L0',
  githubHandle: 'github.com/Hay-L0',
  linkedinUrl: '',
  websiteUrl: 'https://my-portfolio-wine-delta-10.vercel.app',
  resumeUrl: RESUME_PDF_URL,
};

export const EDUCATION = {
  institution: 'Bells University of Technology, Ota, Nigeria',
  degree: 'B.Tech. Computer Science',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: 'HackerRank',
    title: 'Software Engineer (Role Certification)',
  },
  {
    issuer: 'HackerRank',
    title: 'REST API (Intermediate)',
  },
  {
    issuer: 'HackerRank',
    title: 'Problem Solving (Intermediate)',
  },
  {
    issuer: 'Microsoft Learn',
    title: 'Develop an AI App with Microsoft Foundry SDK',
  },
  {
    issuer: 'Microsoft Learn',
    title: 'Integrate Custom Tools into Your Agent',
  },
  {
    issuer: 'Microsoft Learn',
    title: 'Get Started with Generative AI and Agents in Azure',
    date: 'Oct 2026',
  },
];

export const HERO_METAPHOR = {
  title: 'The Layered Architectural Datum',
  rationale:
    'Four stacked planes — infrastructure, logic, interaction, and surface. Scroll to open the monolith.',
  phases: [
    {
      number: '01',
      label: 'Monolith',
      summary: 'Unified product silhouette.',
    },
    {
      number: '02',
      label: 'Stratification',
      summary: 'Layers separate along aligned axes.',
    },
    {
      number: '03',
      label: 'Deconstruction',
      summary: 'Grids, traces, and frames revealed.',
    },
    {
      number: '04',
      label: 'Resolve',
      summary: 'Order before selected work.',
    },
  ],
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'coachify',
    index: '01',
    title: 'Coachify',
    subtitle: 'Career-development platform with Jabari, a RAG AI interview coach',
    discipline: 'Full-Stack · AI Apps',
    status: 'In Development',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_ai_product_1797965467980.jpg',
    imageAlt:
      'Fine art studio photograph of stacked optical glass prisms refracting warm ivory and saturated crimson planes of light',
    figureCaption: 'Fig. 01 — Coachify AI interview & career pipeline.',
    overview:
      'Unifies resume creation, AI cover letters, interview practice, and job-readiness guidance in one web app.',
    motivation:
      'Replaces scattered prep tools with session-aware coaching and resilient fallbacks.',
    contribution:
      'Built the Next.js client, FastAPI backend, Jabari RAG engine, provider fallbacks, and job-insight endpoints.',
    features: [
      { label: 'Jabari AI coach via Python, FastAPI & RAG', state: 'In Development' },
      { label: 'Provider & predefined-question interview fallbacks', state: 'In Development' },
      { label: 'Simulated job-insight APIs on skills & readiness', state: 'In Development' },
      { label: 'Resume creation & AI cover letter flows', state: 'In Development' },
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'RAG',
      'Gemini API',
      'REST APIs',
      'PostgreSQL',
    ],
    architecture:
      'Next.js/TypeScript client calling FastAPI REST endpoints. Jabari pulls PostgreSQL session context via RAG before prompting Gemini with fallback guards.',
    architectureSteps: ['Next.js Client', 'FastAPI REST', 'RAG Context', 'Gemini API', 'Fallback Guard'],
    challenges:
      'Keeping multi-turn interview sessions flowing even when an AI provider fails or rate-limits.',
    tradeoffs:
      'Paired provider fallbacks with deterministic question banks; job-insight guidance is explicitly labeled as simulated.',
    repoUrl: 'https://github.com/Hay-L0/Coachify',
    verificationNote:
      'Active build from Umar Fadahunsi’s resume. Job-insight data is simulated.',
  },
  {
    id: 'the-5th-avenue',
    index: '02',
    title: 'The 5th Avenue',
    subtitle: 'University media platform for video, conversations & entertainment',
    discipline: 'Full-Stack · RBAC',
    status: 'In Development',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_web_platform_1797965466203.jpg',
    imageAlt:
      'Minimalist studio photograph of a matte black desk display showing an abstract charcoal, ivory, and crimson Swiss grid',
    figureCaption: 'Fig. 02 — Modular public & admin surfaces for The 5th Avenue.',
    overview:
      'Brings video, campus discussions, and student entertainment together with role-protected admin tools.',
    motivation:
      'Gives campus media a central archive and clean editorial submission workflow.',
    contribution:
      'Building public discovery views and Supabase-backed admin workflows on PostgreSQL.',
    features: [
      { label: 'Responsive public media discovery', state: 'In Development' },
      { label: 'Centralised content admin dashboard', state: 'In Development' },
      { label: 'Database-driven roles via Supabase', state: 'In Development' },
      { label: 'Student applications & submissions', state: 'In Development' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    architecture:
      'Next.js + Tailwind frontend backed by Supabase and PostgreSQL with database-driven role policies separating browsing and review.',
    architectureSteps: ['Public Discovery', 'Submissions', 'Supabase Roles', 'Admin Workflow', 'PostgreSQL'],
    challenges:
      'Separating public discovery cleanly from multi-role student, reviewer, and admin workflows.',
    tradeoffs:
      'Used Supabase database roles over a custom auth server to keep PostgreSQL as the single source of truth.',
    repoUrl: 'https://github.com/Hay-L0',
    verificationNote: 'Active build documented from Umar Fadahunsi’s resume.',
  },
  {
    id: 'hpe-rest-service',
    index: '03',
    title: 'Spring Boot Employee Management System',
    subtitle: 'RESTful employee-record service with structured JSON & data models',
    discipline: 'Backend · Java & Spring Boot',
    status: 'In Development',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_backend_systems_1797965468278.jpg',
    imageAlt:
      'Macro studio photograph of precision-milled dark charcoal aluminum fins and circuit geometry with a crimson edge light',
    figureCaption: 'Fig. 03 — Structured REST service & JSON data modeling.',
    overview:
      'Enterprise REST service work during my HPE Software Engineering Internship using Java and Spring Boot.',
    motivation:
      'Internal platforms depend on strict JSON contracts, clear models, and repeatable API checks.',
    contribution:
      'Implementing GET/POST flows, JSON endpoints, data models, and client-to-service testing (Dec 2026 – Present).',
    features: [
      { label: 'Spring Boot GET & POST REST flows', state: 'In Development' },
      { label: 'JSON endpoints & employee data models', state: 'In Development' },
      { label: 'Client-to-service response validation', state: 'In Development' },
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'JSON'],
    architecture:
      'Layered Spring Boot REST API validating typed JSON payloads against employee-record data models.',
    architectureSteps: ['Client Request', 'GET / POST', 'JSON Contract', 'Data Model', 'Validation'],
    challenges:
      'Maintaining predictable validation and consistent JSON payloads across service requests.',
    tradeoffs:
      'Favoured clear HTTP semantics over extra abstraction. Internal repo remains private to HPE.',
    verificationNote:
      'Based strictly on verified resume items. No proprietary HPE details included.',
  },
  {
    id: 'editorial-engineering-portfolio',
    index: '04',
    title: 'Editorial Engineering Portfolio',
    subtitle: 'Scroll-choreographed monograph with interactive skill solar system',
    discipline: 'Creative Frontend · Motion',
    status: 'Completed',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_editorial_system_1797965465240.jpg',
    imageAlt:
      'Overhead architectural photograph of stacked matte charcoal plates, crimson acrylic drafting sheet, and cotton grid paper',
    figureCaption: 'Fig. 04 — Charcoal substrate, crimson frame, off-white paper.',
    overview:
      'This live portfolio pairing Swiss editorial typography, Anime.js v5 scroll choreography, and an interactive orbital skill explorer.',
    motivation:
      'Demonstrates frontend architecture, motion craft, and responsiveness directly instead of static cards.',
    contribution:
      'Designed and built end-to-end: design tokens, pointer glitch field, scroll timelines, solar system, and case-study reader.',
    features: [
      { label: 'Interactive pointer/touch geometric background', state: 'Completed' },
      { label: 'Anime.js v5 scroll-linked hero & section choreography', state: 'Completed' },
      { label: 'Draggable, zoomable orbital skill solar system', state: 'Completed' },
      { label: 'Verified resume PDF & case-study modal', state: 'Completed' },
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Anime.js v5', 'Iconsax', 'Vite'],
    architecture:
      'Compositor-safe motion via requestAnimationFrame and Anime.js timelines without React re-renders during scroll or pointer input.',
    architectureSteps: ['Design Tokens', 'Motion Field', 'Scroll Timelines', 'Orbital Physics', 'Case Modal'],
    challenges:
      'Keeping 3D zoom/drag physics and scroll animations smooth without clipping on mobile.',
    tradeoffs:
      'Used CSS 3D transforms and inline SVG instead of WebGL for crisp DPI text and fast loads.',
    liveUrl: 'https://my-portfolio-wine-delta-10.vercel.app',
    repoUrl: 'https://github.com/Hay-L0',
    verificationNote: 'Completed and live.',
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    index: '01',
    title: 'Frontend Architecture',
    summary:
      'Responsive component systems in React, Next.js, TypeScript, and Tailwind CSS.',
    focusAreas: ['Component UI', 'Responsive', 'TypeScript', 'Accessibility'],
  },
  {
    index: '02',
    title: 'Backend & REST APIs',
    summary:
      'Structured REST services in FastAPI, Node.js/Express, and Spring Boot.',
    focusAreas: ['Spring Boot', 'FastAPI', 'Node / Express', 'API Testing'],
  },
  {
    index: '03',
    title: 'AI Apps & Fallbacks',
    summary:
      'RAG pipelines and Gemini integrations backed by reliable fallback flows.',
    focusAreas: ['RAG', 'Gemini API', 'Fallbacks', 'Agents'],
  },
  {
    index: '04',
    title: 'Data & Role Security',
    summary:
      'PostgreSQL, Supabase, Prisma, and Clerk with role-based access control.',
    focusAreas: ['PostgreSQL', 'Supabase', 'Clerk Auth', 'RBAC'],
  },
];

export const EXPERIENCE_LEDGER: ExperienceItem[] = [
  {
    index: '01',
    role: 'Software Engineering Intern',
    organisation: 'Hewlett Packard Enterprise (HPE)',
    period: 'Dec 2026 – Present',
    summary:
      'Building enterprise employee-record REST services with Java and Spring Boot.',
    responsibilities: [
      'Extending Spring Boot REST GET and POST flows for employee records.',
      'Implementing JSON endpoints, data models, and request/response tests.',
    ],
  },
  {
    index: '02',
    role: 'Frontend Engineer Intern',
    organisation: 'KRAVE',
    period: 'Sep 2026 – Nov 2026',
    summary:
      'Delivered responsive Next.js interfaces for students and business owners.',
    responsibilities: [
      'Built consistent mobile and desktop UI experiences in Next.js.',
      'Partnered with the lead developer on reusable components and features.',
    ],
  },
];

/**
 * Curated 12 major skills powering the interactive Orbital Solar System.
 * Additional skills from the resume appear in the full categorized ledger below.
 */
export const ORBIT_SKILLS: OrbitSkill[] = [
  // Ring 1 — Core Frontend
  {
    id: 'react',
    name: 'React.js',
    ring: 1,
    category: 'Frontend',
    angleOffset: 15,
    size: 56,
    accent: '#FFFFFF',
    summary: 'Component-based UI across production web apps.',
    usedIn: ['Coachify', 'The 5th Avenue', 'Editorial Portfolio'],
    relatedProjectId: 'editorial-engineering-portfolio',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    ring: 1,
    category: 'Frontend',
    angleOffset: 105,
    size: 54,
    accent: '#F4F1EA',
    summary: 'App routing, responsive interfaces, and admin dashboards.',
    usedIn: ['KRAVE', 'Coachify', 'The 5th Avenue'],
    relatedProjectId: 'the-5th-avenue',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    ring: 1,
    category: 'Frontend',
    angleOffset: 195,
    size: 52,
    accent: '#D91E18',
    summary: 'Strict types for safer components and API contracts.',
    usedIn: ['Coachify', 'The 5th Avenue', 'Editorial Portfolio'],
    relatedProjectId: 'the-5th-avenue',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    ring: 1,
    category: 'Frontend',
    angleOffset: 285,
    size: 50,
    accent: '#F4F1EA',
    summary: 'Token-driven styling and responsive layouts.',
    usedIn: ['The 5th Avenue', 'Editorial Portfolio'],
    relatedProjectId: 'the-5th-avenue',
  },

  // Ring 2 — Backend & APIs
  {
    id: 'python',
    name: 'Python',
    ring: 2,
    category: 'Backend & APIs',
    angleOffset: 48,
    size: 54,
    accent: '#F4F1EA',
    summary: 'AI orchestration, retrieval pipelines, and APIs.',
    usedIn: ['Coachify (Jabari AI)'],
    relatedProjectId: 'coachify',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    ring: 2,
    category: 'Backend & APIs',
    angleOffset: 138,
    size: 52,
    accent: '#D91E18',
    summary: 'Fast REST services powering RAG context and fallbacks.',
    usedIn: ['Coachify (Jabari AI)'],
    relatedProjectId: 'coachify',
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    ring: 2,
    category: 'Backend & APIs',
    angleOffset: 228,
    size: 54,
    accent: '#FFFFFF',
    summary: 'Java REST APIs for enterprise employee records.',
    usedIn: ['Hewlett Packard Enterprise'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    ring: 2,
    category: 'Backend & APIs',
    angleOffset: 318,
    size: 48,
    accent: '#B8B4AC',
    summary: 'Express services, tooling, and API integration.',
    usedIn: ['Full-Stack Web Services'],
  },

  // Ring 3 — AI & Data
  {
    id: 'rag',
    name: 'RAG / LLM',
    ring: 3,
    category: 'AI & Data',
    angleOffset: 25,
    size: 54,
    accent: '#D91E18',
    summary: 'Session-aware retrieval pipelines with fallback guards.',
    usedIn: ['Coachify (Jabari AI)', 'Microsoft Learn AI'],
    relatedProjectId: 'coachify',
  },
  {
    id: 'gemini',
    name: 'Gemini API',
    ring: 3,
    category: 'AI & Data',
    angleOffset: 115,
    size: 52,
    accent: '#FFFFFF',
    summary: 'Interview prompt generation and follow-up flows.',
    usedIn: ['Coachify'],
    relatedProjectId: 'coachify',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    ring: 3,
    category: 'AI & Data',
    angleOffset: 205,
    size: 54,
    accent: '#F4F1EA',
    summary: 'Relational storage for content and role-based data.',
    usedIn: ['Coachify', 'The 5th Avenue'],
    relatedProjectId: 'the-5th-avenue',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    ring: 3,
    category: 'AI & Data',
    angleOffset: 295,
    size: 50,
    accent: '#D91E18',
    summary: 'Database-driven roles and protected admin workflows.',
    usedIn: ['The 5th Avenue'],
    relatedProjectId: 'the-5th-avenue',
  },
];

export const TOOLBOX_GROUPS: ToolboxGroup[] = [
  {
    category: 'Frontend',
    description: 'Interfaces & styling systems.',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Design',
      'Component-Based Development',
    ],
  },
  {
    category: 'Backend & APIs',
    description: 'REST services & data models.',
    items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs'],
  },
  {
    category: 'AI Application Development',
    description: 'RAG & resilient LLM flows.',
    items: ['Retrieval-Augmented Generation (RAG)', 'LLM Integration', 'Gemini API'],
  },
  {
    category: 'Databases & Authentication',
    description: 'Persistence & role security.',
    items: [
      'PostgreSQL',
      'Supabase',
      'Prisma',
      'Clerk',
      'Authentication',
      'Role-Based Access Control',
    ],
  },
  {
    category: 'Tools & Workflow',
    description: 'Shipping, builds & design.',
    items: ['Git', 'GitHub', 'Vite', 'Figma', 'Vercel', 'Docker'],
  },
];
