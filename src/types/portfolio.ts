export type ProjectCategory = 
  | "all"
  | "ai-ml"
  | "nlp-rag"
  | "computer-vision"
  | "full-stack";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  category: ProjectCategory;
  displayCategory?: "Generative AI" | "Computer Vision" | "Machine Learning" | "Full Stack AI";
  icon?: "brain" | "spark" | "layers" | "database" | "code";
  tone?: "blue" | "violet" | "cyan" | "magenta" | "green";
  tags: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured?: boolean;
  imageUrl?: string;
  imageAlt?: string;
}

export type SkillCategory = 
  | "ai-ml"
  | "deep-learning-vision"
  | "nlp-rag"
  | "fullstack-backend"
  | "databases"
  | "devops-tools";

export interface SkillItem {
  name: string;
  level: "Advanced" | "Proficient" | "Familiar";
  icon?: string;
  highlight?: boolean;
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Full-Time" | "Internship" | "Research" | "Freelance";
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  skillsCovered: string[];
}

export interface TerminalCommandResponse {
  output: string | string[];
  isError?: boolean;
}
