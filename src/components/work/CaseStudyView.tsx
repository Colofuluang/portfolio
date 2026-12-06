"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CaseStudyArchitectureSvg } from "@/components/visuals/CaseStudyArchitectureSvg";
import { caseStudies, type CaseStudySlug } from "@/content/caseStudies";
import { useLanguage } from "@/context/LanguageContext";
import { EDITORIAL_EASE, fadeUpVariant, viewportConfig } from "@/lib/motion";

interface CaseStudyViewProps {
  slug: CaseStudySlug;
}

export function CaseStudyView({ slug }: CaseStudyViewProps) {
  const { locale, content } = useLanguage();
  const isZh = locale === "zh";
  const data = caseStudies[slug][locale];
  const [lightboxMode, setLightboxMode] = useState<"architecture" | "demo" | null>(null);

  useEffect(() => {
    document.title = `${data.pageTitle} | Yangyang Gao`;
  }, [data.pageTitle]);

  useEffect(() => {
    if (!lightboxMode) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxMode(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxMode]);

  const repoHref = `https://github.com${data.meta.repoPath}`;
  const repoDisplay = `github.com${data.meta.repoPath}`;

  return (
    <main className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
      {/* Top Overview & Metadata Header */}
      <header className="border-b border-[var(--border-subtle)] pb-14 pt-12 md:pb-20 md:pt-16">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <Link
            href="/#work"
            className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
          >
            {data.navigation.backToWork}
          </Link>

          <div className="max-w-[68ch] space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              CASE STUDY · {data.index}
            </p>
            <h1
              className={`font-light text-[var(--text-primary)] ${
                isZh
                  ? "text-[28px] leading-[1.35] md:text-[36px]"
                  : "text-[32px] leading-[1.2] tracking-[-0.02em] md:text-[40px]"
              }`}
            >
              {data.title}
            </h1>
            <p className="text-base font-light text-[var(--text-secondary)] md:text-lg">
              {data.subtitle}
            </p>
            <p
              className={`pt-2 font-light text-[var(--text-secondary)] ${
                isZh
                  ? "text-[15px] leading-[1.85] md:text-[16px]"
                  : "text-[15px] leading-[1.75] md:text-[16px]"
              }`}
            >
              {data.summary}
            </p>
          </div>

          {/* 4-Column Minimal Metadata Bar */}
          <dl className="grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                {data.meta.roleLabel}
              </dt>
              <dd className="text-sm font-light text-[var(--text-primary)]">
                {data.meta.role}
              </dd>
            </div>

            <div className="space-y-1.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                {data.meta.timelineLabel}
              </dt>
              <dd className="font-mono text-sm font-light tabular-nums text-[var(--text-primary)]">
                {data.meta.timeline}
              </dd>
            </div>

            <div className="space-y-1.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                {data.meta.stackLabel}
              </dt>
              <dd className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {data.meta.stack}
              </dd>
            </div>

            <div className="space-y-2.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                {data.meta.demoHost && data.meta.demoLabel
                  ? `${data.meta.demoLabel} / ${data.meta.repoLabel}`
                  : data.meta.repoLabel}
              </dt>
              <dd className="flex flex-col items-start gap-2">
                {data.meta.demoHost ? (
                  <a
                    href={`https://${data.meta.demoHost}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-[var(--border-hover)] pb-0.5 font-mono text-xs text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--text-primary)]"
                  >
                    {data.meta.demoHost} ↗
                  </a>
                ) : null}
                <a
                  href={repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[var(--border-hover)] pb-0.5 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                >
                  {repoDisplay} ↗
                </a>
              </dd>
            </div>
          </dl>
        </motion.div>
      </header>

      {/* Article Body: Centered Single Reading Column (max-w-[68ch]) + Wide Figure Breakouts */}
      <article className="space-y-24 py-20 md:space-y-28 md:py-28">
        {/* 01 Context & Problem */}
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto max-w-[68ch] space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
              {data.sections.context.number}
            </p>
            <h2 className="text-[22px] font-light text-[var(--text-primary)] md:text-[26px]">
              {data.sections.context.heading}
            </h2>
          </div>

          <div
            className={`space-y-6 font-light text-[var(--text-secondary)] ${
              isZh
                ? "text-[15px] leading-[1.85] md:text-[16px]"
                : "text-[15px] leading-[1.75] md:text-[16px]"
            }`}
          >
            {data.sections.context.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] pt-1">
            {data.sections.context.painPoints.map((point, idx) => (
              <li
                key={point}
                className="flex gap-4 py-4 text-sm font-light leading-[1.8] text-[var(--text-secondary)]"
              >
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* 02 Why AI & System Architecture */}
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-12"
        >
          <div className="mx-auto max-w-[68ch] space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
                {data.sections.architecture.number}
              </p>
              <h2 className="text-[22px] font-light text-[var(--text-primary)] md:text-[26px]">
                {data.sections.architecture.heading}
              </h2>
            </div>

            <div
              className={`space-y-6 font-light text-[var(--text-secondary)] ${
                isZh
                  ? "text-[15px] leading-[1.85] md:text-[16px]"
                  : "text-[15px] leading-[1.75] md:text-[16px]"
              }`}
            >
              {data.sections.architecture.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Wide Breakout Figure Container (max-w-[1040px]) */}
          <figure className="mx-auto max-w-[1040px] space-y-4">
            <button
              type="button"
              onClick={() => setLightboxMode("architecture")}
              aria-label={
                isZh ? "点击放大查看系统架构图" : "Click to enlarge architecture diagram"
              }
              className="group block w-full cursor-zoom-in rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-left transition-colors duration-200 hover:border-[var(--border-hover)] md:p-8"
            >
              <CaseStudyArchitectureSvg slug={slug} locale={locale} />
            </button>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
              <figcaption>{data.sections.architecture.figureCaption}</figcaption>
              <span>{isZh ? "点击架构图放大" : "Click diagram to zoom"}</span>
            </div>
          </figure>
        </motion.section>

        {/* 03 Key Product Decisions & Trade-offs */}
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-12"
        >
          <div className="mx-auto max-w-[68ch] space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
                {data.sections.decisions.number}
              </p>
              <h2 className="text-[22px] font-light text-[var(--text-primary)] md:text-[26px]">
                {data.sections.decisions.heading}
              </h2>
            </div>
            <p
              className={`font-light text-[var(--text-secondary)] ${
                isZh
                  ? "text-[15px] leading-[1.85] md:text-[16px]"
                  : "text-[15px] leading-[1.75] md:text-[16px]"
              }`}
            >
              {data.sections.decisions.intro}
            </p>
          </div>

          {/* Editorial Comparison Table (Wide Breakout) */}
          <div className="mx-auto max-w-[1040px] overflow-x-auto border-y border-[var(--border-subtle)]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {data.sections.decisions.tableHeaders.map((header) => (
                    <th key={header} className="py-4 pr-6 font-normal">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-sm font-light">
                {data.sections.decisions.comparisonRows.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-5 pr-6 font-normal text-[var(--text-primary)]">
                      {row.dimension}
                    </td>
                    <td className="py-5 pr-6 leading-[1.7] text-[var(--text-muted)]">
                      {row.naiveApproach}
                    </td>
                    <td className="py-5 pr-6 leading-[1.7] text-[var(--text-primary)]">
                      {row.chosenDesign}
                    </td>
                    <td className="py-5 leading-[1.7] text-[var(--text-secondary)]">
                      {row.productImpact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Trade-off Deep-Dive Cards (Centered Reading Column) */}
          <div className="mx-auto max-w-[68ch] space-y-6">
            {data.sections.decisions.tradeoffs.map((item) => (
              <div
                key={item.index}
                className="space-y-4 border-l-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 md:p-7"
              >
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                    {item.index}
                  </p>
                  <h3 className="text-lg font-normal text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                </div>

                <dl className="space-y-3 text-sm font-light leading-[1.8] text-[var(--text-secondary)]">
                  <div>
                    <dt className="inline font-mono text-xs text-[var(--text-muted)]">
                      {isZh ? "核心张力：" : "Tension: "}
                    </dt>
                    <dd className="inline">{item.tension}</dd>
                  </div>
                  <div>
                    <dt className="inline font-mono text-xs text-[var(--text-muted)]">
                      {isZh ? "放弃方案：" : "Alternative: "}
                    </dt>
                    <dd className="inline">{item.alternative}</dd>
                  </div>
                  <div>
                    <dt className="inline font-mono text-xs text-[var(--text-primary)]">
                      {isZh ? "最终取舍：" : "Decision: "}
                    </dt>
                    <dd className="inline text-[var(--text-primary)]">
                      {item.decision}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-mono text-xs text-[var(--text-muted)]">
                      {isZh ? "权衡依据：" : "Rationale: "}
                    </dt>
                    <dd className="inline">{item.rationale}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 04 Solution & Boundaries */}
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-12"
        >
          <div className="mx-auto max-w-[68ch] space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
              {data.sections.solution.number}
            </p>
            <h2 className="text-[22px] font-light text-[var(--text-primary)] md:text-[26px]">
              {data.sections.solution.heading}
            </h2>
          </div>

          {data.sections.solution.demoImage ? (
            <figure className="mx-auto max-w-[1040px] space-y-4">
              <button
                type="button"
                onClick={() => setLightboxMode("demo")}
                aria-label={data.sections.solution.demoImage.caption}
                className="group relative block aspect-[1800/888] w-full cursor-zoom-in overflow-hidden rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-colors duration-200 hover:border-[var(--border-hover)]"
              >
                <Image
                  src={data.sections.solution.demoImage.src}
                  alt={data.sections.solution.demoImage.alt}
                  fill
                  sizes="(max-width: 1040px) 100vw, 1040px"
                  className="rounded-none object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                />
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                <figcaption>{data.sections.solution.demoImage.caption}</figcaption>
                <span>{isZh ? "点击实机图放大" : "Click screenshot to zoom"}</span>
              </div>
            </figure>
          ) : null}

          <div className="mx-auto max-w-[68ch] space-y-10">
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)]">
                {data.sections.solution.highlightsTitle}
              </h3>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {data.sections.solution.highlights.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-sm font-light leading-[1.85] text-[var(--text-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {data.sections.solution.boundariesTitle}
              </h3>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {data.sections.solution.boundaries.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-sm font-light leading-[1.85] text-[var(--text-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* 05 Reflection & Next Steps */}
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto max-w-[68ch] space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
              {data.sections.reflection.number}
            </p>
            <h2 className="text-[22px] font-light text-[var(--text-primary)] md:text-[26px]">
              {data.sections.reflection.heading}
            </h2>
          </div>

          <div
            className={`space-y-6 font-light text-[var(--text-secondary)] ${
              isZh
                ? "text-[15px] leading-[1.85] md:text-[16px]"
                : "text-[15px] leading-[1.75] md:text-[16px]"
            }`}
          >
            {data.sections.reflection.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {data.sections.reflection.nextSteps.map((step, idx) => (
              <li
                key={step}
                className="flex gap-4 py-4 text-sm font-light leading-[1.8] text-[var(--text-secondary)]"
              >
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </motion.section>
      </article>

      {/* Bottom Minimal Navigation: Back to Home + Next Case Study */}
      <nav
        aria-label="Case study pagination"
        className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0"
      >
        <Link
          href="/"
          className="group flex flex-col justify-center gap-2 py-10 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] md:px-6 md:first:pl-0"
        >
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            INDEX
          </span>
          <span className="text-lg font-light text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
            {data.navigation.backToHome}
          </span>
        </Link>

        <Link
          href={`/work/${data.navigation.nextSlug}`}
          className="group flex flex-col items-start justify-center gap-2 py-10 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] md:items-end md:px-6 md:last:pr-0"
        >
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {data.navigation.nextProjectLabel} · {data.navigation.nextIndex}
          </span>
          <span className="inline-flex items-center gap-2 text-lg font-light text-[var(--text-primary)]">
            <span>{data.navigation.nextTitle}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </Link>
      </nav>

      <footer className="flex items-center justify-between border-t border-[var(--border-subtle)] py-10 font-mono text-xs text-[var(--text-muted)]">
        <span>{content.footer.copyright}</span>
        <a
          href="#"
          className="transition-colors duration-200 hover:text-[var(--text-primary)]"
        >
          {content.footer.backToTop}
        </a>
      </footer>

      {/* Minimal Monochrome Lightbox for Architecture Diagram & Live Demo Screenshot */}
      <AnimatePresence>
        {lightboxMode ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              lightboxMode === "demo" && data.sections.solution.demoImage
                ? data.sections.solution.demoImage.caption
                : data.sections.architecture.figureCaption
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            onClick={() => setLightboxMode(null)}
            className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-6 md:p-12"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-[1200px] cursor-default space-y-4 border border-[var(--border-hover)] bg-[var(--bg-surface)] p-4 md:p-8"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                <span>
                  {lightboxMode === "demo" && data.sections.solution.demoImage
                    ? data.sections.solution.demoImage.caption
                    : data.sections.architecture.figureCaption}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxMode(null)}
                  className="rounded-[2px] border border-[var(--border-hover)] px-3 py-1 text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
                >
                  ESC
                </button>
              </div>
              {lightboxMode === "demo" && data.sections.solution.demoImage ? (
                <div className="relative aspect-[1800/888] max-h-[78vh] w-full overflow-hidden bg-[#0A0A0A]">
                  <Image
                    src={data.sections.solution.demoImage.src}
                    alt={data.sections.solution.demoImage.alt}
                    fill
                    sizes="94vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <CaseStudyArchitectureSvg slug={slug} locale={locale} />
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
