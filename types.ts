
export interface Project {
  id: string;
  title: string;
  techStack: string[];
  description: string;
  longDescription?: string;
  outcomes: string[];
  imageUrl: string;
  videoUrl?: string; // New field for video support
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface Skill {
  name: string;
  proficiency: number; // 0-100
  description?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface HomeConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroSummary: string;
  heroBackgroundImage?: string;
  overviewTitle: string;
  overviewSummary: string;
  overviewImage?: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  resumeUrl?: string;
  homeConfig: HomeConfig;
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
}
