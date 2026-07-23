export interface Project {
  id: string
  title: string
  tagline: string
  overview: string
  architecture: string
  techStack: string[]
  challenges: string[]
  features: string[]
  images: string[]
  github?: string
  liveDemo?: string
  accent: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  description: string
  highlights: string[]
}

export interface SkillGroup {
  category: string
  skills: string[]
  icon: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  tags: string[]
  readTime: string
  date: string
  url?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  quote: string
}

export interface Stat {
  label: string
  value: number
  suffix: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}
