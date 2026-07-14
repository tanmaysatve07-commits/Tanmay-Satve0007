/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill, ExperienceItem } from './types';

export const PROFILE = {
  name: 'Tanmay Satve',
  title: 'Full Stack Developer & AI Engineer',
  tagline: 'Bridging the gap between pixel-perfect frontends and intelligent, scalable backends.',
  email: 'tanmaysatve608@gmail.com',
  github: 'https://github.com/tanmaysatve',
  linkedin: 'https://linkedin.com/in/tanmaysatve',
  location: 'India',
  bio: 'I specialize in building modular, production-ready full-stack applications and engineering robust generative AI-powered pipelines. With deep expertise in React, Node.js, and Google’s Gemini ecosystem, I build secure, high-performance systems designed to elevate user experiences.',
};

export const SKILLS: Skill[] = [
  // Frontend
  {
    name: 'React / Next.js',
    category: 'frontend',
    level: 95,
    iconName: 'Code',
    description: 'Expertise in modern custom hooks, contexts, state libraries, and Server Component architectures.',
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    level: 92,
    iconName: 'FileJson',
    description: 'Strong strictly typed software design, utility types, and generic module creation.',
  },
  {
    name: 'Tailwind CSS & Motion',
    category: 'frontend',
    level: 90,
    iconName: 'Paintbrush',
    description: 'High-fidelity responsive styling, fluid layout micro-interactions, and custom transitions.',
  },
  {
    name: 'HTML5 / CSS3 / ES6+',
    category: 'frontend',
    level: 95,
    iconName: 'Globe',
    description: 'Semantic markup, accessibility, CSS Grid, custom properties, and optimized standard JS logic.',
  },
  
  // Backend
  {
    name: 'Node.js / Express',
    category: 'backend',
    level: 90,
    iconName: 'Server',
    description: 'Scalable event-driven RESTful microservices, custom middlewares, and secure JWT auth systems.',
  },
  {
    name: 'PostgreSQL / SQL',
    category: 'backend',
    level: 88,
    iconName: 'Database',
    description: 'Complex relational databases, transaction isolation levels, querying, and performance tuning.',
  },
  {
    name: 'MongoDB & Firestore',
    category: 'backend',
    level: 87,
    iconName: 'FolderClosed',
    description: 'NoSQL collection architecture, indexing strategy, and flexible real-time syncing triggers.',
  },
  {
    name: 'Drizzle ORM / Prisma',
    category: 'backend',
    level: 85,
    iconName: 'Cpu',
    description: 'Type-safe database interaction, multi-dialect migration scripts, and relationship modeling.',
  },

  // AI & Machine Learning
  {
    name: 'Gemini API & LLMs',
    category: 'ai-ml',
    level: 92,
    iconName: 'Sparkles',
    description: 'Advanced prompt development, structural outputs using JSON schemas, and streaming chat engines.',
  },
  {
    name: 'RAG Architectures',
    category: 'ai-ml',
    level: 88,
    iconName: 'Search',
    description: 'Retrieval Augmented Generation with vector embeddings and knowledge base contexts.',
  },
  {
    name: 'AI Tool Function Calling',
    category: 'ai-ml',
    level: 90,
    iconName: 'Wrench',
    description: 'Teaching AI models to securely run local system or API functions based on prompt triggers.',
  },

  // Tools & Cloud
  {
    name: 'Git & GitHub Actions',
    category: 'tools-cloud',
    level: 90,
    iconName: 'GitBranch',
    description: 'Trunk-based development, semantic branch resolution, and automated CI/CD pipeline triggers.',
  },
  {
    name: 'Docker & Containers',
    category: 'tools-cloud',
    level: 80,
    iconName: 'Container',
    description: 'Building lean container images, multi-stage Dockerfiles, and dev container configurations.',
  },
  {
    name: 'Google Cloud Platform',
    category: 'tools-cloud',
    level: 85,
    iconName: 'Cloud',
    description: 'Deploying serverless apps to Cloud Run, Firebase auth configurations, and security rule tuning.',
  },
  {
    name: 'Vite / Bundlers',
    category: 'tools-cloud',
    level: 92,
    iconName: 'Workflow',
    description: 'Configuring optimized application builds, tree-shaking, fast module resolution, and asset optimization.',
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'intellidraft',
    title: 'IntelliDraft',
    description: 'Enterprise AI document architect powered by Gemini 2.5 Flash, featuring rich real-time formatting and exports.',
    longDescription: 'IntelliDraft is a secure co-authoring workspace allowing teams to draft complex legal, technical, and commercial contracts with a highly fine-tuned, context-aware Gemini assistant. It features real-time dynamic clause suggestion, auto-summarization tabs, schema alignment checks, and instant print-ready styled exports.',
    category: 'ai-ml',
    tags: ['React', 'Express', 'Gemini API', 'Tailwind CSS', 'TypeScript'],
    imageUrl: 'https://picsum.photos/seed/draft/800/600',
    githubUrl: 'https://github.com/tanmaysatve/intellidraft',
    demoUrl: 'https://intellidraft.example.com',
    highlights: [
      'Enforced custom JSON structures with the latest @google/genai SDK.',
      'Designed responsive document editor with side-by-side prompt chat.',
      'Implemented clean client-side dynamic document exports with printable styles.'
    ]
  },
  {
    id: 'syncboard',
    title: 'SyncBoard',
    description: 'High-fidelity collaborative team workspace featuring instant drag-and-drop kanban cards and progress charts.',
    longDescription: 'SyncBoard is a complete team planning application built for high-performance project organization. It provides real-time state synchronization across team views, custom sprints tracking, and interactive retrospective dashboards. Styled with fluid movement, giving team members a crisp, cohesive operational tool.',
    category: 'fullstack',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Motion'],
    imageUrl: 'https://picsum.photos/seed/board/800/600',
    githubUrl: 'https://github.com/tanmaysatve/syncboard',
    demoUrl: 'https://syncboard.example.com',
    highlights: [
      'Engineered optimistic local state updates resulting in 0ms input latency.',
      'Designed beautiful sprint velocity charts and reports using Recharts.',
      'Created custom spring-based drag and drop layout cards with motion.'
    ]
  },
  {
    id: 'apextrader',
    title: 'ApexTrader Terminal',
    description: 'High-performance interactive data charting dashboard for global stock indices, built for speed and density.',
    longDescription: 'ApexTrader is a single-screen real-time terminal built to stream, calculate, and display financial candlesticks, technical indices, and custom price targets. It leverages intensive browser performance optimizations to ensure stable, jitter-free interaction even with rapid market tick updates.',
    category: 'frontend',
    tags: ['Vite', 'Recharts', 'TypeScript', 'Lucide Icons', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/trader/800/600',
    githubUrl: 'https://github.com/tanmaysatve/apextrader',
    demoUrl: 'https://apextrader.example.com',
    highlights: [
      'Designed optimized canvas charts rendering up to 5,000 tick values smoothly.',
      'Integrated live client state management utilizing robust local storage snapshots.',
      'Created a responsive, dense dashboard grid perfect for multi-monitor setups.'
    ]
  },
  {
    id: 'neuralsense',
    title: 'NeuralSense Engine',
    description: 'Automated multi-lingual sentiment analytics engine parsing feedback and auto-drafting responses.',
    longDescription: 'NeuralSense is a modern microservice designed to clean, classify, and intelligently respond to customer reviews and bug reports. It interprets textual nuance and sentiment strength using Gemini models, categories issue topics automatically, and drafts highly accurate support emails for agent review.',
    category: 'ai-ml',
    tags: ['Node.js', 'Gemini API', 'Express', 'TypeScript', 'Drizzle ORM'],
    imageUrl: 'https://picsum.photos/seed/neural/800/600',
    githubUrl: 'https://github.com/tanmaysatve/neuralsense',
    demoUrl: 'https://neuralsense.example.com',
    highlights: [
      'Achieved a 94% classification accuracy across 12 product categories.',
      'Integrated an automated sentiment drift analyzer mapping 30-day feedback waves.',
      'Created secure express API routes to proxy calls and safeguard Gemini secrets.'
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp1',
    role: 'Senior Full Stack & AI Developer',
    company: 'Vertex Systems',
    period: '2024 - Present',
    type: 'work',
    description: 'Leading AI integration architectures and microservice deployment to support enterprise document workspaces.',
    bullets: [
      'Architected Gemini-driven automated co-authoring suites, accelerating complex client document drafting by 75%.',
      'Orchestrated Node.js microservices with load-balanced express pipelines, securing 99.9% application uptime.',
      'Pioneered robust database indexing and ORM strategies, improving database query execution speed by 35%.'
    ],
    skills: ['React', 'Express', 'TypeScript', 'Gemini API', 'PostgreSQL', 'Tailwind CSS']
  },
  {
    id: 'exp2',
    role: 'Full Stack Software Engineer',
    company: 'PixelCraft Agency',
    period: '2022 - 2024',
    type: 'work',
    description: 'Designed interactive web platforms, payment integrations, and modular UI component toolkits for diverse client needs.',
    bullets: [
      'Shipped 15+ complex client websites with robust backends and custom analytics, maintaining clean responsive layouts.',
      'Structured comprehensive modular component libraries, boosting code reuse across agency projects by 50%.',
      'Configured multi-tier auth middleware and integrated secure checkout gates with third-party providers.'
    ],
    skills: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'MongoDB', 'Motion']
  },
  {
    id: 'exp3',
    role: 'Bachelor of Engineering in Computer Science',
    company: 'State Technical University',
    period: '2018 - 2022',
    type: 'education',
    description: 'Graduated with First Class Distinction. Developed core strengths in computer architecture, data structures, and algorithms.',
    bullets: [
      'Won First Prize in the Annual University Hackathon (2021) for building an offline-first disaster response coordination web app.',
      'Published academic project evaluating real-time text analysis strategies under variable network constraints.',
      'Maintained academic excellence and led the student engineering mentoring forum.'
    ],
    skills: ['Data Structures', 'Algorithms', 'Web Technologies', 'JavaScript', 'Database Systems']
  }
];
