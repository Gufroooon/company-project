export type Language = 'id' | 'en';
export type Theme = 'dark' | 'light';

export interface TeamMember {
  id: string;
  name: string;
  role: {
    id: string;
    en: string;
  };
  bio: {
    id: string;
    en: string;
  };
  image: string;
  portfolioUrl: string;
  socials: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    website?: string;
  };
  skills: string[];
}

export interface ServiceItem {
  id: string;
  title: {
    id: string;
    en: string;
  };
  subtitle: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  iconName: string;
  badge: string;
  colSpan: string; // Tailwind grid span
  colorGradient: string;
  techTags: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  iconName: string;
  metric: string;
  highlight: {
    id: string;
    en: string;
  };
}

export interface ProcessStep {
  number: string;
  title: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  duration: {
    id: string;
    en: string;
  };
  deliverables: {
    id: string[];
    en: string[];
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: {
    id: string;
    en: string;
  };
  rating: number;
  projectType: string;
}
