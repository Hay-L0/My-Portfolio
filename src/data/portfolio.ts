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
  headline: 'Building digital products at the intersection of engineering and experience.',
  description:
    'Frontend & Software Engineer with hands-on experience building responsive web applications, RESTful services and full-stack products using React, Next.js, TypeScript, Java and Python.',
  summaryLong:
    'Experienced in frontend development, API integration, database-backed applications and AI-powered features, with a focus on maintainable implementation and practical user experiences.',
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
  status: 'In Progress',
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
    'Rather than an arbitrary decorative object, the hero is an isometric four-plane product stack—infrastructure plinth, system logic bus, interaction aperture, and editorial surface. Scrolling unlocks the unified monolith into its constituent engineering layers, illustrating how durable systems resolve into calm user experience.',
  phases: [
    {
      number: '01',
      label: 'Monolith',
      summary: 'One unified product silhouette perceived by the end user.',
    },
    {
      number: '02',
      label: 'Stratification',
      summary: 'Interfaces, motion frames, and system logic separate along aligned axes.',
    },
    {
      number: '03',
      label: 'Deconstruction',
      summary: 'Internal registration grids, traces, and typography become inspectable.',
    },
    {
      number: '04',
      label: 'Resolve',
      summary: 'Components settle into an ordered editorial frame leading into selected work.',
    },
  ],
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'coachify',
    index: '01',
    title: 'Coachify',
    subtitle: 'Full-stack career-development platform with Jabari, a RAG-powered AI interview coach',
    discipline: 'Full-Stack · AI Application Development',
    status: 'In Development',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_ai_product_1797965467980.jpg',
    imageAlt:
      'Fine art studio photograph of stacked optical glass prisms refracting warm ivory and saturated crimson planes of light',
    figureCaption: 'Fig. 01 — Editorial representation of Coachify’s multi-stage AI interview & career pipeline.',
    overview:
      'A career-development platform bringing resume creation, AI-assisted cover letters, interview practice, and job-readiness guidance together inside one unified application.',
    motivation:
      'Job seekers often fragment their preparation across disconnected document tools, generic question banks, and one-off chat prompts. Coachify unifies session-aware practice with practical fallback reliability.',
    contribution:
      'Full-Stack & AI Application Developer: designed and implemented the Next.js/TypeScript client, Python FastAPI backend, Jabari RAG interview engine, provider-fallback architecture, and job-insight REST endpoints.',
    features: [
      { label: 'Jabari AI interview coach using Python, FastAPI & RAG for session context', state: 'In Development' },
      { label: 'Provider-fallback and predefined-question fallback for uninterrupted interview flow', state: 'In Development' },
      { label: 'Simulated job-insight guidance on trends, skills & readiness via REST APIs', state: 'In Development' },
      { label: 'Unified resume creation and AI-assisted cover letter workflows', state: 'In Development' },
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
      'Next.js and React TypeScript frontend communicating with a Python FastAPI service over REST APIs. Jabari retrieves session context through a RAG pipeline backed by PostgreSQL before generating interview prompts and follow-ups via the Gemini API, guarded by provider and static-question fallbacks.',
    architectureSteps: ['Next.js Client', 'FastAPI REST', 'RAG Context', 'Gemini API', 'Fallback Guard'],
    challenges:
      'Preserving conversational continuity across multi-turn interview sessions while preventing upstream LLM outages or rate limits from stalling the user mid-interview.',
    tradeoffs:
      'Implemented deterministic predefined-question fallbacks alongside model-provider fallback so session flow remains reliable when an AI provider is unavailable, and scoped job-insight views explicitly as simulated guidance during active development.',
    repoUrl: 'https://github.com/Hay-L0/Coachify',
    verificationNote:
      'Active development project documented directly from Umar Fadahunsi’s resume. Job-insight guidance is explicitly presented as simulated data.',
  },
  {
    id: 'the-5th-avenue',
    index: '02',
    title: 'The 5th Avenue',
    subtitle: 'Responsive university media platform uniting video, campus conversations & entertainment',
    discipline: 'Full-Stack · Content & RBAC Platform',
    status: 'In Development',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_web_platform_1797965466203.jpg',
    imageAlt:
      'Minimalist studio photograph of a matte black desk display showing an abstract charcoal, ivory, and crimson Swiss grid',
    figureCaption: 'Fig. 02 — Editorial plate representing The 5th Avenue’s modular public and admin interfaces.',
    overview:
      'A responsive university media platform combining video content, campus conversations, and student-led entertainment in one cohesive digital experience with dedicated administrative controls.',
    motivation:
      'Campus media and student initiatives are frequently scattered across social feeds with no central archive or structured editorial submission workflow. The 5th Avenue creates a durable home for discovery and governance.',
    contribution:
      'Full-Stack Developer: building both public-facing content discovery views and protected administrative dashboards powered by Supabase database-driven roles and PostgreSQL.',
    features: [
      { label: 'Responsive public-facing media discovery experience across mobile & desktop', state: 'In Development' },
      { label: 'Administrative dashboard for centralised content management', state: 'In Development' },
      { label: 'Supabase-backed database-driven roles & protected workflows', state: 'In Development' },
      { label: 'Student applications and community submission pipelines', state: 'In Development' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    architecture:
      'Next.js App Router frontend styled with Tailwind CSS connected to Supabase and PostgreSQL. Role-based access control is enforced directly through database-driven roles to isolate public browsing from editorial review and student application workflows.',
    architectureSteps: ['Public Discovery', 'Student Submissions', 'Supabase Roles', 'Admin Workflow', 'PostgreSQL'],
    challenges:
      'Designing clean UX boundaries between public discovery and multi-role administration so student contributors, reviewers, and admins each see only their authorized workflows.',
    tradeoffs:
      'Adopted Supabase and database-driven role policies over a custom standalone auth server to accelerate secure administrative workflow development while keeping PostgreSQL as the single source of truth.',
    repoUrl: 'https://github.com/Hay-L0',
    verificationNote:
      'Active development project documented directly from Umar Fadahunsi’s resume.',
  },
  {
    id: 'hpe-rest-service',
    index: '03',
    title: 'Spring Boot Employee Management System',
    subtitle: 'RESTful employee-record management service with structured JSON responses & data models',
    discipline: 'Backend Systems · Java & Spring Boot',
    status: 'In Development',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_backend_systems_1797965468278.jpg',
    imageAlt:
      'Macro studio photograph of precision-milled dark charcoal aluminum fins and circuit geometry with a crimson edge light',
    figureCaption: 'Fig. 03 — Editorial plate representing structured REST service architecture and data modeling.',
    overview:
      'Enterprise backend service work carried out as a Software Engineering Intern at Hewlett Packard Enterprise (HPE), developing a RESTful employee-record management service with Java Spring Boot.',
    motivation:
      'Reliable internal platforms rely on clear JSON contracts, well-structured data models, and repeatable client-to-service verification before shipping.',
    contribution:
      'Backend Developer / Software Engineering Intern (Dec 2026 – Present): implementing GET and POST API flows, structured JSON endpoints and data models, and validating client-to-service request/response behaviour.',
    features: [
      { label: 'Spring Boot REST service extensions for GET & POST flows', state: 'In Development' },
      { label: 'JSON-based API endpoints and structured employee data models', state: 'In Development' },
      { label: 'Client-to-service request & response behaviour testing', state: 'In Development' },
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'JSON'],
    architecture:
      'Layered Spring Boot REST service handling typed JSON payloads across GET and POST endpoints, backed by structured employee-record models and validated through end-to-end request/response testing.',
    architectureSteps: ['Client Request', 'GET / POST Controller', 'JSON Contract', 'Data Model', 'Response Check'],
    challenges:
      'Ensuring predictable request validation and consistent JSON payload contracts across enterprise client-to-service workflows.',
    tradeoffs:
      'Prioritized strict schema adherence and transparent HTTP response semantics over unnecessary abstraction. Internal repository details remain private to HPE.',
    verificationNote:
      'Documented strictly from verified internship bullet points on Umar Fadahunsi’s resume. No proprietary internal details included.',
  },
  {
    id: 'editorial-engineering-portfolio',
    index: '04',
    title: 'Editorial Engineering Portfolio',
    subtitle: 'Scroll-choreographed monograph, interactive skill solar system & geometric background',
    discipline: 'Creative Frontend · Motion Architecture',
    status: 'Completed',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_editorial_system_1797965465240.jpg',
    imageAlt:
      'Overhead architectural photograph of stacked matte charcoal plates, crimson acrylic drafting sheet, and cotton grid paper',
    figureCaption: 'Fig. 04 — Material study: charcoal substrate, crimson registration frame, warm off-white drafting paper.',
    overview:
      'The live portfolio experience open in your browser. Built as one unified design language pairing Swiss editorial typography, stepped geometric distortion, Anime.js v5 scroll choreography, Iconsax icons, and an interactive orbital skill system.',
    motivation:
      'Rather than listing frontend skills inside static cards, the portfolio demonstrates interface architecture, compositor-safe animation, spatial interaction, and accessibility firsthand.',
    contribution:
      'Designed and built end-to-end: global CSS design tokens, zero-re-render pointer distortion engine, 64px vertical navigation rail, four-phase isometric hero installation, interactive solar system skill explorer, and case study reader.',
    features: [
      { label: 'Site-wide geometric glitch field with distance-attenuated pointer & touch physics', state: 'Completed' },
      { label: 'Anime.js v5 onScroll() four-phase layered 3D hero separation', state: 'Completed' },
      { label: 'Interactive Orbital Solar System with drag-spin, tilt, zoom & skill inspection', state: 'Completed' },
      { label: 'Verified resume integration, PDF download & responsive case study reader', state: 'Completed' },
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Anime.js v5', 'Iconsax', 'Vite'],
    architecture:
      'Decoupled motion and layout architecture. The GlobalGeometricField mutates compositor transforms via requestAnimationFrame with Anime.js recovery—avoiding React re-renders during pointer movement. The hero runs a sticky stage driven by Anime.js createTimeline({ autoplay: onScroll() }).',
    architectureSteps: ['Design Tokens', 'Geometric Field', 'Scroll Timeline', 'Orbital Physics', 'Modal Reader'],
    challenges:
      'Combining interactive zoom/drag orbital exploration and scroll-linked 3D separation without interfering with normal browser scrolling or readability on mobile devices.',
    tradeoffs:
      'Used layered HTML, CSS 3D transforms, and crisp inline vector graphics rather than WebGL/Three.js to keep bundle size small, typography razor sharp at all DPIs, and reduced-motion fallbacks seamless.',
    liveUrl: 'https://my-portfolio-wine-delta-10.vercel.app',
    repoUrl: 'https://github.com/Hay-L0',
    verificationNote: 'Completed and live in this application.',
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    index: '01',
    title: 'Frontend Architecture',
    summary:
      'Structuring responsive, component-based interfaces in React, Next.js, TypeScript, and Tailwind CSS so products remain consistent across mobile and desktop.',
    focusAreas: ['Component-based UI', 'Responsive design', 'TypeScript safety', 'Accessibility'],
  },
  {
    index: '02',
    title: 'Backend & REST APIs',
    summary:
      'Developing and extending structured RESTful services using Python FastAPI, Node.js/Express, and Java Spring Boot with clean JSON contracts and data models.',
    focusAreas: ['Spring Boot REST', 'FastAPI services', 'Node.js / Express', 'Request testing'],
  },
  {
    index: '03',
    title: 'AI Applications & Fallbacks',
    summary:
      'Integrating LLMs, Gemini API, and retrieval-augmented generation (RAG) into practical product workflows guarded by deterministic fallback strategies.',
    focusAreas: ['RAG context pipelines', 'Gemini API', 'Provider fallback', 'Agent tooling'],
  },
  {
    index: '04',
    title: 'Data & Role Security',
    summary:
      'Designing database-backed applications using PostgreSQL, Supabase, Prisma, and Clerk with role-based access control and protected administrative flows.',
    focusAreas: ['PostgreSQL & Prisma', 'Supabase RLS', 'Clerk Auth', 'RBAC workflows'],
  },
];

export const EXPERIENCE_LEDGER: ExperienceItem[] = [
  {
    index: '01',
    role: 'Software Engineering Intern',
    organisation: 'Hewlett Packard Enterprise (HPE)',
    period: 'Dec 2026 – Present',
    summary:
      'Contributing to enterprise backend service development for employee-record management using Java and Spring Boot.',
    responsibilities: [
      'Developing and extending a Spring Boot REST service for employee-record management, including GET and POST request flows.',
      'Implementing JSON-based API endpoints and data models, and testing client-to-service request and response behaviour.',
    ],
  },
  {
    index: '02',
    role: 'Frontend Engineer Intern',
    organisation: 'KRAVE',
    period: 'Sep 2026 – Nov 2026',
    summary:
      'Built responsive web product interfaces focused on clarity and cross-device consistency for students and business owners.',
    responsibilities: [
      'Built responsive website interfaces in Next.js for students and business owners, supporting consistent experiences across mobile and desktop.',
      'Worked with the lead developer to deliver maintainable frontend components and UI features for a product environment.',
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
    summary: 'Primary library for building maintainable component-based user interfaces across web products.',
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
    summary: 'Full-stack React framework used for responsive product interfaces, routing, and administrative dashboards.',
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
    summary: 'Typed foundation ensuring predictable API contracts, safer component refactoring, and reliable state flows.',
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
    summary: 'Utility-first styling architecture pairing design tokens with consistent responsive layout geometry.',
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
    summary: 'Core language for AI backend orchestration, retrieval pipelines, and structured API services.',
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
    summary: 'High-speed Python framework powering REST APIs, RAG session context, and interview fallback flows.',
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
    summary: 'Java backend framework used to develop and extend JSON-based REST services for employee records.',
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
    summary: 'JavaScript runtime supporting full-stack Express services, tooling, and API integration workflows.',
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
    summary: 'Retrieval-augmented generation pipelines grounding LLM responses inside session context and fallback guards.',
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
    summary: 'Model integration powering interview prompt generation, follow-ups, and resilient provider fallbacks.',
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
    summary: 'Primary relational database anchoring structured records, editorial content, and role-governed data.',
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
    summary: 'Backend-as-a-service powering database-driven roles, protected admin workflows, and submissions.',
    usedIn: ['The 5th Avenue'],
    relatedProjectId: 'the-5th-avenue',
  },
];

export const TOOLBOX_GROUPS: ToolboxGroup[] = [
  {
    category: 'Frontend',
    description: 'Interface architecture, styling systems, and responsive execution.',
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
    description: 'RESTful service design, typed data models, and testing.',
    items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs'],
  },
  {
    category: 'AI Application Development',
    description: 'Context-grounded LLM products and resilient fallback flows.',
    items: ['Retrieval-Augmented Generation (RAG)', 'LLM Integration', 'Gemini API'],
  },
  {
    category: 'Databases & Authentication',
    description: 'Relational persistence, auth flows, and role-based access.',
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
    description: 'Version control, UI collaboration, builds, and deployment.',
    items: ['Git', 'GitHub', 'Vite', 'Figma', 'Vercel', 'Docker'],
  },
];
