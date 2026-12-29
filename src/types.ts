export type ProjectCategory = "cv" | "edge" | "systems";

export interface MetricItem {
  value: string;
  label: string;
  sub?: string;
}

export interface CodeHighlight {
  filename: string;
  language: string;
  code: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  categories: ProjectCategory[];
  summary: string;
  breakdown: string;
  points: string[];
  metrics: MetricItem[];
  techStack: string[];
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  codeHighlight?: CodeHighlight;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  points: string[];
  highlightMetric?: MetricItem;
  technologies: string[];
  featured?: boolean;
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  tags: string[];
}

export interface Publication {
  id: string;
  status: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  grade?: string;
  gradeLabel?: string;
  details: string[];
}

export interface Award {
  id: string;
  title: string;
  sub: string;
  description: string;
  date: string;
  badge?: string;
}

export interface Profile {
  name: string;
  tagline: string;
  manifesto: string;
  availability: string;
  email: string;
  secondaryEmail: string;
  location: string;
  resumeUrl: string;
  links: {
    github: string;
    linkedin: string;
    kaggle: string;
    leetcode: string;
  };
}
