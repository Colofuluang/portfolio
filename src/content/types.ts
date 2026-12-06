export type Locale = "zh" | "en";

export interface NavItem {
  id: "work" | "research" | "about";
  label: string;
  href: string;
}

export interface SiteMeta {
  title: string;
  description: string;
  brandName: string;
  resumeUrl: string;
  resumeLabel: string;
}

export interface NavigationContent {
  items: NavItem[];
  resumeLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  languageAriaLabel: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  signature: string;
  roleLabel: string;
  primaryCta: string;
  secondaryCta: string;
  figureCaption: string;
  heroImageAlt: string;
}

export interface ProjectSummary {
  index: string;
  slug: "devflow-ai" | "deep-research-agent" | "vinyl-typewriter";
  title: string;
  subtitle: string;
  tagline: string;
  tags: string[];
  ctaLabel: string;
  demoHost?: string;
  demoCtaLabel?: string;
  previewImage?: string;
  previewImageAlt?: string;
  previewCaption: string;
}

export interface ResearchMetric {
  label: string;
  baseline: string;
  improved: string;
  note: string;
}

export interface ResearchSummary {
  eyebrow: string;
  statusNote: string;
  title: string;
  subtitle: string;
  pillars: {
    index: string;
    label: string;
    description: string;
  }[];
  metrics: ResearchMetric[];
  figureCaption: string;
  stageLabels: {
    stageOne: string;
    stageTwo: string;
  };
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  detail: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  items: string[];
}

export interface PhotoNoteItem {
  id: string;
  index: string;
  src: string;
  caption: string;
  alt: string;
}

export interface VisualNotesContent {
  eyebrow: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  closeLabel: string;
  photos: PhotoNoteItem[];
}

export interface ContactLabels {
  resumeLabel: string;
  resumeAction: string;
  githubLabel: string;
  githubHandle: string;
  emailLabel: string;
  emailAddress: string;
  copyHint: string;
  copiedToast: string;
  phoneLabel: string;
  revealPhoneCta: string;
  callPhoneCta: string;
}

export interface AboutSummary {
  eyebrow: string;
  heading: string;
  educationTitle: string;
  education: EducationItem[];
  honorsTitle: string;
  honors: string[];
  capabilitiesTitle: string;
  capabilities: CapabilityGroup[];
  visualNotes: VisualNotesContent;
  contactEyebrow: string;
  contact: ContactLabels;
}

export interface FooterContent {
  copyright: string;
  backToTop: string;
}

export interface PortfolioContent {
  locale: Locale;
  htmlLang: "zh-CN" | "en";
  meta: SiteMeta;
  nav: NavigationContent;
  hero: HeroContent;
  workSection: {
    eyebrow: string;
    heading: string;
    items: ProjectSummary[];
  };
  researchSection: ResearchSummary;
  aboutSection: AboutSummary;
  footer: FooterContent;
}
