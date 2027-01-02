export const CATEGORIES = ['Frontend', 'AI Enabled', 'RAG', 'Full Stack', 'Experiments', '3D'] as const;
export type Category = (typeof CATEGORIES)[number];
export type ProjectKind = 'Personal project' | 'Experiment' | 'Learning project' | 'Professional';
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
  /** Pixel width of srcSmall (default 720): used for the srcset descriptor. */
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

export interface EvalMetric {
  label: string;
  value: string;
  note?: string;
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
  order: number;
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
  decisions: Decision[];
  challenges: Challenge[];
  lessons: string[];
  related?: string[];
  needsReview?: boolean;
  /** Honest framing note for learning/experimental projects. */
  disclaimer?: string;
  /** Whether a preview video clip exists under static/videos/projects/. */
  previewVideo?: boolean;
  /** Measured results for AI/evaluated projects. */
  evaluation?: EvalMetric[];
  /** Commands to run the project locally. */
  runInstructions?: string[];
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
  positioning: string;
  summary: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  siteUrl: string;
  toptal?: string;
  /** Public path (relative to the site base) to a downloadable resume PDF, if published. */
  resumeUrl?: string;
  /** Short, current-focus statements rendered on About ("Now"). */
  now?: string[];
  /** Short proof points rendered as chips in the hero. */
  proof?: string[];
  /** Topics currently being studied, rendered on About. */
  learning?: string[];
  strengths: Array<{ title: string; body: string }>;
  writing: WritingItem[];
  talks: TalkItem[];
  education: Array<{ school: string; degree: string; timeframe: string }>;
}
