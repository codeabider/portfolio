export const CATEGORIES = ['Frontend', 'AI Agents', 'RAG', 'Full Stack', 'Experiments'] as const;
export type Category = (typeof CATEGORIES)[number];
export type ProjectKind = 'Personal project' | 'Experiment' | 'Learning project';
export type MediaKind = 'screenshot' | 'illustration';

export interface StackGroup {
  label: string;
  items: string[];
}

export interface GalleryItem {
  /** Path under static/, e.g. /images/projects/<slug>/preview.jpg */
  src: string;
  /** Optional smaller variant for srcset, e.g. /images/projects/<slug>/preview-720.jpg */
  srcSmall?: string;
  /** Pixel width of srcSmall (default 720) — used for the srcset descriptor. */
  srcSmallWidth?: number;
  width: number;
  height: number;
  kind: MediaKind;
  alt: string;
  caption: string;
}

export interface ArchitectureLayer {
  title: string;
  items: Array<{ label: string; note?: string; accent?: boolean }>;
}

export interface Decision {
  title: string;
  body: string;
  tradeoff?: string;
}

export interface Challenge {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  kind: ProjectKind;
  status: string;
  timeframe: string;
  role?: string;
  featured: boolean;
  categories: Category[];
  repoUrl?: string | null;
  demoUrl?: string | null;
  linksNote?: string;
  tags: string[];
  stack: StackGroup[];
  gallery: GalleryItem[];
  body: string;
  features: string[];
  architecture: { layers: ArchitectureLayer[] };
  dataFlow: string[];
  contribution: string[];
  decisions: Decision[];
  challenges: Challenge[];
  lessons: string[];
  related?: string[];
  needsReview?: boolean;
}

export interface CaseStudy {
  slug: string;
  company: string;
  companyNote?: string;
  role: string;
  timeframe: string;
  startSort: string; // YYYY-MM for ordering, newest first
  location: string;
  summary: string;
  bullets: string[];
  technologies: string[];
  needsReview: boolean;
  body: string;
  architecture?: { layers: ArchitectureLayer[] };
  outcomes?: string[];
  lessons?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
  evidence?: Array<{ label: string; href: string }>;
}

export interface WritingItem {
  title: string;
  /** Public article URL; omit when the piece is not linked anywhere. */
  href?: string;
  note?: string;
}

export interface TalkItem {
  title: string;
  /** Public recording or slides URL; omit when nothing is linked yet. */
  href?: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  positioning: string;
  summary: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  siteUrl: string;
  strengths: Array<{ title: string; body: string }>;
  aiFocus: Array<{ title: string; body: string; href?: string }>;
  highlights: Array<{ company: string; title: string; body: string; href: string }>;
  skillGroups: SkillGroup[];
  writing: WritingItem[];
  talks: TalkItem[];
  education: Array<{ school: string; degree: string; timeframe: string }>;
}
