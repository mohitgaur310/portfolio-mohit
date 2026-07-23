import type { BlogPost, Experience, Project, SkillGroup, Stat, Testimonial } from '@/types'

export const PERSONAL = {
  name: 'Mohit Gaur',
  role: 'Backend Engineer',
  tagline:
    'Building scalable backend systems, APIs, distributed architectures and real-time applications.',
  email: 'mohitgaur.dev@gmail.com',
  github: 'https://github.com/mohitgaur',
  linkedin: 'https://linkedin.com/in/mohitgaur',
  resumeUrl: '/resume.pdf',
  location: 'India',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#tech' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
]

export const ABOUT_STATS = [
  { label: 'Years Experience', value: '3+' },
  { label: 'APIs Built', value: '10+' },
  { label: 'Projects Built', value: '10+' },
  { label: 'Focus', value: 'Backend First' },
]

export const SKILL_PROGRESS = [
  { name: 'Node.js / Express', level: 92 },
  { name: 'TypeScript / JavaScript', level: 90 },
  { name: 'MongoDB / PostgreSQL', level: 88 },
  { name: 'Redis / RabbitMQ', level: 85 },
  { name: 'System Design', level: 82 },
  { name: 'AWS / Docker', level: 78 },
]

export const TECH_STACK: SkillGroup[] = [
  {
    category: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Express', 'TypeScript', 'JavaScript', 'NestJS (future)'],
  },
  {
    category: 'Frontend',
    icon: 'layout',
    skills: ['React', 'Next.js', 'React Native', 'Tailwind'],
  },
  {
    category: 'Databases',
    icon: 'database',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Elasticsearch', 'Redis'],
  },
  {
    category: 'Message Queues',
    icon: 'queue',
    skills: ['RabbitMQ'],
  },
  {
    category: 'Cloud',
    icon: 'cloud',
    skills: ['AWS S3', 'Docker', 'GitHub Actions'],
  },
  {
    category: 'Tools',
    icon: 'tools',
    skills: ['Git', 'Postman', 'Swagger', 'Linux', 'VS Code'],
  },
]

export const EXPERIENCE: Experience[] = [
  {
    id: 'exp-1',
    role: 'Backend Developer',
    company: 'Warehouse Management System',
    period: '2023 — Present',
    description:
      'Building enterprise warehouse infrastructure with event-driven services, real-time notifications, and high-throughput REST APIs.',
    highlights: [
      'REST APIs',
      'RabbitMQ',
      'AWS S3',
      'Notifications',
      'WebSockets',
      'Role based APIs',
      'Performance optimization',
    ],
  },
  {
    id: 'exp-2',
    role: 'Backend Developer',
    company: 'Product Engineering',
    period: '2022 — 2023',
    description:
      'Delivered full-stack features across Node APIs and React clients — shipping product features, fixing production bugs, and owning deployments.',
    highlights: [
      'Node APIs',
      'MongoDB',
      'React',
      'Feature development',
      'Bug fixing',
      'Deployment',
    ],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'car-rental',
    title: 'Car Rental Platform',
    tagline: 'Peer-to-peer vehicle listing & booking',
    overview:
      'A marketplace where owners list vehicles and renters book with availability windows, payments, and an admin panel for operations oversight.',
    architecture:
      'React SPA → JWT-secured Node APIs → MongoDB for listings/bookings, AWS for media & infra, payment webhooks updating booking state machines.',
    techStack: ['Node.js', 'React', 'MongoDB', 'JWT', 'AWS'],
    challenges: [
      'Preventing double-bookings across overlapping availability',
      'Secure payment confirmation flows',
      'Admin tooling for dispute and inventory oversight',
    ],
    features: [
      'List vehicles',
      'Rent cars',
      'Booking',
      'Availability',
      'Payments',
      'Admin Panel',
    ],
    images: [],
    github: 'https://github.com/mohitgaur',
    accent: '#8B5CF6',
  },
  {
    id: 'wms',
    title: 'Warehouse Management System',
    tagline: 'Enterprise inventory & order orchestration',
    overview:
      'An enterprise WMS handling inventory, orders, stock movements, and async notifications across warehouse operations.',
    architecture:
      'REST APIs for CRUD + workflows, RabbitMQ for async notification & stock events, AWS for storage and deployment, real-time alerts for critical stock thresholds.',
    techStack: ['Node.js', 'REST APIs', 'RabbitMQ', 'AWS', 'MongoDB'],
    challenges: [
      'Eventual consistency between inventory and order pipelines',
      'Reliable notification delivery via queues',
      'High-volume stock updates under concurrent warehouse activity',
    ],
    features: [
      'Inventory',
      'Orders',
      'Stock',
      'Notifications',
      'RabbitMQ pipelines',
      'AWS integrations',
    ],
    images: [],
    github: 'https://github.com/mohitgaur',
    accent: '#06B6D4',
  },
  {
    id: 'cms',
    title: 'Content Management System',
    tagline: 'Strapi-powered CMS with offline sync',
    overview:
      'A content platform built on Strapi with migration tooling, localization, search, offline sync, SQLite generation, and JSON compression for edge delivery.',
    architecture:
      'Strapi CMS core → localization & search plugins → migration scripts → offline sync layer generating compressed SQLite/JSON payloads for clients.',
    techStack: ['Strapi', 'SQLite', 'Node.js', 'Search', 'Localization'],
    challenges: [
      'Safe schema migrations across environments',
      'Efficient offline payload compression',
      'Localized content consistency across locales',
    ],
    features: [
      'Migration',
      'Localization',
      'Search',
      'Offline Sync',
      'SQLite generation',
      'JSON compression',
    ],
    images: [],
    github: 'https://github.com/mohitgaur',
    accent: '#3B82F6',
  },
]

export const ACHIEVEMENT_STATS: Stat[] = [
  { label: 'Production APIs Developed', value: 10, suffix: '+' },
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Projects Built', value: 10, suffix: '+' },
]

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Designing Idempotent Node.js APIs',
    excerpt:
      'Patterns for safe retries, idempotency keys, and exactly-once side effects in distributed backends.',
    tags: ['Node.js', 'Architecture'],
    readTime: '8 min',
    date: '2025-11-12',
  },
  {
    id: 'blog-2',
    title: 'Redis Beyond Caching',
    excerpt:
      'Using Redis for rate limiting, geo queries, pub/sub, and short-lived coordination locks.',
    tags: ['Redis', 'System Design'],
    readTime: '6 min',
    date: '2025-09-03',
  },
  {
    id: 'blog-3',
    title: 'RabbitMQ for Reliable Notifications',
    excerpt:
      'Queue topology, dead-letter strategies, and consumer acknowledgements that survive failure.',
    tags: ['RabbitMQ', 'Architecture'],
    readTime: '7 min',
    date: '2025-06-18',
  },
  {
    id: 'blog-4',
    title: 'System Design for Real-time Tracking',
    excerpt:
      'WebSocket fan-out, presence, and geo indexing trade-offs for live location products.',
    tags: ['System Design', 'Architecture'],
    readTime: '10 min',
    date: '2025-03-22',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alex Rivera',
    role: 'Engineering Lead',
    company: 'Logistics Co.',
    quote:
      'Mohit ships backend systems that stay calm under pressure — clean APIs, thoughtful queues, and production-ready observability.',
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    role: 'Product Manager',
    company: 'Mobility Startup',
    quote:
      'He translates product ambiguity into reliable services. Real-time features landed on time without compromising data integrity.',
  },
  {
    id: 't3',
    name: 'Jordan Lee',
    role: 'CTO',
    company: 'Marketplace Inc.',
    quote:
      'A backend-first engineer who still cares about UX. Our booking pipeline became faster and far more trustworthy.',
  },
]
