interface StatusBadge {
  available: boolean;
  text: string;
}

interface StatItem {
  value: string;
  label: string;
  subtext?: string;
}

interface SocialLink {
  platform: string;
  url: string;
  username: string;
  iconName: string;
}

export interface PersonalDetails {
  name: string;
  preferredName: string;
  roleTitle: string;
  statusBadge: StatusBadge;
  shortTagline: string;
  introduction: string;
  aboutParagraphs: string[];
  location: {
    city: string;
    country: string;
    timezone: string;
  };
  stats: StatItem[];
  socials: SocialLink[];
  contactEmail: string;
  resumeUrl: string;
}

interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Proficient" | "Familiar";
  iconName: string;
  category: "languages" | "frontend" | "backend" | "databases" | "devops" | "tools";
  description: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: SkillItem[];
}

interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
}

interface ProjectCaseStudy {
  overview: string;
  contextAndProblem: string;
  solutionArchitecture: string[];
  technicalHighlights: string[];
  keyChallengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  systemDiagramSnippet?: string;
  benchmarkResults: {
    metric: string;
    before?: string;
    after: string;
    improvement: string;
  }[];
  lessonsLearned: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: number;
  featured?: boolean;
  category: "Systems & AI" | "Full Stack" | "Frontend" | "Cloud & DevOps";
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics: ProjectMetric[];
  highlights: string[];
  accentColor: string;
  iconName: string;
  diagramType: "pipeline" | "architecture" | "dashboard" | "mesh";
  caseStudy: ProjectCaseStudy;
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
  highlights: string[];
  coursework: string[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  badgeText: string;
  iconName: string;
}

interface ExploringTopic {
  id: string;
  title: string;
  status: "Deep Dive" | "Prototyping" | "Researching" | "Building";
  description: string;
  tags: string[];
  iconName: string;
  accentColor: string;
}
