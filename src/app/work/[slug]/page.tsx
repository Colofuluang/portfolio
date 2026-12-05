import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/work/CaseStudyView";
import {
  CASE_STUDY_SLUGS,
  caseStudies,
  isValidCaseStudySlug,
} from "@/content/caseStudies";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isValidCaseStudySlug(slug)) {
    return {
      title: "Case Study Not Found",
    };
  }

  const zh = caseStudies[slug].zh;
  const en = caseStudies[slug].en;

  return {
    title: zh.pageTitle,
    description: `${zh.summary} ${en.summary}`,
    openGraph: {
      title: `${zh.pageTitle} | Yangyang Gao`,
      description: zh.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${zh.pageTitle} | Yangyang Gao`,
      description: zh.summary,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;

  if (!isValidCaseStudySlug(slug)) {
    notFound();
  }

  return <CaseStudyView slug={slug} />;
}
