import { devflowCaseStudy } from "./devflow";
import { deepResearchCaseStudy } from "./deepResearch";
import type { CaseStudySlug, LocalizedCaseStudy } from "./types";

export type {
  CaseStudyLocaleData,
  CaseStudySlug,
  CaseStudyTradeoff,
  ComparisonRow,
  LocalizedCaseStudy,
} from "./types";

export const CASE_STUDY_SLUGS: readonly CaseStudySlug[] = [
  "devflow-ai",
  "deep-research-agent",
] as const;

export const caseStudies: Record<CaseStudySlug, LocalizedCaseStudy> = {
  "devflow-ai": devflowCaseStudy,
  "deep-research-agent": deepResearchCaseStudy,
};

export function isValidCaseStudySlug(slug: string): slug is CaseStudySlug {
  return slug === "devflow-ai" || slug === "deep-research-agent";
}
