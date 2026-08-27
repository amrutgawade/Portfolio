export interface Project {
  id: number;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'Spring Boot' | 'Frontend' | 'Enterprise';
  projectType: 'Commercial Platform' | 'Commercial SaaS' | 'Client Platform' | 'Hackathon & Open Source' | 'Professional Experience';
  description: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  metrics?: string;
  hasLivePreview?: boolean;
}

export type SkillTier = 'Core Expertise' | 'Professional Experience' | 'Working Knowledge';

export interface SkillItem {
  name: string;
  category: string;
  tier: SkillTier;
  proficiencyLevel: 'Primary Stack' | 'Advanced' | 'Proficient' | 'Working Knowledge';
  experienceYears: string;
  productionUsage: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  skills: SkillItem[];
}

export interface Milestone {
  year: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'experience' | 'education' | 'milestone';
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  event: string;
  organization: string;
  year: string;
  description: string;
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  bulletPoints: string[];
  codeSnippet?: string;
  tags: string[];
}

export interface NowItem {
  status: 'Currently Using' | 'Currently Exploring' | 'Career Focus';
  title: string;
  description: string;
  tags: string[];
}
