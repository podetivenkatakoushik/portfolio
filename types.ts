import { LucideIcon } from 'lucide-react';

// ── Core identity ──────────────────────────────────────────────
export interface PersonalInfo {
  name: { first: string; last: string };
  title: string;
  subtitle: string;
  heroTagline: string;
  bio: string[];
  email: string;
  resumeUrl?: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
  };
}

// ── Education ──────────────────────────────────────────────────
export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  status: string;
}

// ── Skills ─────────────────────────────────────────────────────
export interface SkillCategory {
  title: string;
  skills: string[];
  icon: LucideIcon;
}

// ── Projects & Research ────────────────────────────────────────
export type ProjectStatus =
  | 'Working Prototype'
  | 'In Development'
  | 'Concept'
  | 'Research Concept';

export interface ProjectItem {
  title: string;
  tagline: string;
  domain: string;
  status: ProjectStatus;
  description: string;
  features?: string[];
  plannedFeatures?: string[];
  technologies?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

// ── Certifications ─────────────────────────────────────────────
export interface CertItem {
  title: string;
  issuer: string;
  platform?: string;
  status?: string;
  credentialUrl?: string;
}

// ── Achievements ───────────────────────────────────────────────
export interface AchievementItem {
  title: string;
  description?: string;
  type: 'award' | 'milestone' | 'participation';
  link?: string;
}

// ── Navigation ─────────────────────────────────────────────────
export interface NavLink {
  name: string;
  href: string;
}

// ── SEO ────────────────────────────────────────────────────────
export interface SEOData {
  title: string;
  description: string;
  canonicalUrl: string;
  siteName: string;
}
