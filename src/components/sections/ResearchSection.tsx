"use client";

import { motion } from "framer-motion";
import { PactFrameworkSvg } from "@/components/visuals/PactFrameworkSvg";
import { useLanguage } from "@/context/LanguageContext";
import { fadeUpVariant, viewportConfig } from "@/lib/motion";

export function ResearchSection() {
  const { locale, content } = useLanguage();
  const isZh = locale === "zh";
  const research = content.researchSection;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-[var(--border-subtle)] py-24 md:py-36"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-16"
      >
        {/* Top Eyebrow + Full Bilingual Title (Explicitly No PDF Download Button) */}
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
            {research.eyebrow}
          </p>
          <h2
            id="research-heading"
            className={`max-w-[34ch] font-light text-[var(--text-primary)] ${
              isZh
                ? "text-[24px] leading-[1.38] md:text-[32px]"
                : "text-[26px] leading-[1.24] tracking-[-0.02em] md:text-[34px]"
            }`}
          >
            {research.title}
          </h2>
          <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            {research.subtitle}
          </p>
          <p className="max-w-[58ch] pt-1 text-sm font-light text-[var(--text-secondary)]">
            {research.statusNote}
          </p>
        </div>

        {/* 3-Column Product-Facing Interpretation */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {research.pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-3">
              <p className="font-mono text-xs tracking-[0.12em] text-[var(--text-muted)]">
                {pillar.index} / {pillar.label}
              </p>
              <p
                className={`font-light text-[var(--text-secondary)] ${
                  isZh
                    ? "text-[15px] leading-[1.85]"
                    : "text-[15px] leading-[1.75]"
                }`}
              >
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* 3 High-Contrast Monospace KPI Metrics Strip */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {research.metrics.map((metric) => (
            <div
              key={metric.label}
              className="space-y-2.5 py-8 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {metric.label}
              </p>
              <p className="font-mono text-[28px] font-light tabular-nums tracking-[-0.02em] text-[var(--text-primary)] md:text-[34px]">
                <span className="text-[var(--text-secondary)]">
                  {metric.baseline}
                </span>
                <span className="mx-2.5 text-lg text-[var(--text-muted)]">
                  →
                </span>
                <span>{metric.improved}</span>
              </p>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {metric.note}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width Dark-Adapted PACT Framework Container */}
        <PactFrameworkSvg
          stageOneLabel={research.stageLabels.stageOne}
          stageTwoLabel={research.stageLabels.stageTwo}
          caption={research.figureCaption}
        />
      </motion.div>
    </section>
  );
}
