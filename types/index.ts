export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  wide?: boolean;
}

export interface SkillGroup {
  label: string;
  skills: string[];
  fullWidth: boolean;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}