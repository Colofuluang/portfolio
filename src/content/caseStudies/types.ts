import type { Locale } from "../types";

export type CaseStudySlug =
  | "devflow-ai"
  | "deep-research-agent"
  | "vinyl-typewriter";

export interface CaseStudyTradeoff {
  index: string;
  title: string;
  tension: string;
  alternative: string;
  decision: string;
  rationale: string;
}

export interface ComparisonRow {
  dimension: string;
  naiveApproach: string;
  chosenDesign: string;
  productImpact: string;
}

export interface CaseStudyLocaleData {
  slug: CaseStudySlug;
  index: string;
  pageTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  meta: {
    roleLabel: string;
    role: string;
    timelineLabel: string;
    timeline: string;
    stackLabel: string;
    stack: string;
    repoLabel: string;
    repoPath: string;
    demoLabel?: string;
    demoHost?: string;
  };
  sections: {
    context: {
      number: string;
      heading: string;
      paragraphs: string[];
      painPoints: string[];
    };
    architecture: {
      number: string;
      heading: string;
      paragraphs: string[];
      figureCaption: string;
    };
    decisions: {
      number: string;
      heading: string;
      intro: string;
      tableHeaders: [string, string, string, string];
      comparisonRows: ComparisonRow[];
      tradeoffs: CaseStudyTradeoff[];
    };
    solution: {
      number: string;
      heading: string;
      demoImage?: {
        src: string;
        alt: string;
        caption: string;
      };
      highlightsTitle: string;
      highlights: string[];
      boundariesTitle: string;
      boundaries: string[];
    };
    reflection: {
      number: string;
      heading: string;
      paragraphs: string[];
      nextSteps: string[];
    };
  };
  navigation: {
    backToWork: string;
    backToHome: string;
    nextProjectLabel: string;
    nextSlug: CaseStudySlug;
    nextTitle: string;
    nextIndex: string;
  };
}

export type LocalizedCaseStudy = Record<Locale, CaseStudyLocaleData>;
