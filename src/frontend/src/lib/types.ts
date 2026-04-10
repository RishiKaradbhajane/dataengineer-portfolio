export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  architecture: string;
  impact: string;
  image: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
