"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectPreviewSvg } from "@/components/visuals/ProjectPreviewSvg";
import { useLanguage } from "@/context/LanguageContext";
import { fadeUpVariant, viewportConfig } from "@/lib/motion";

export function SelectedWorkSection() {
  const { locale, content } = useLanguage();
  const isZh = locale === "zh";

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="border-t border-[var(--border-subtle)] py-24 md:py-36"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="mb-14 space-y-3"
      >
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
          {content.workSection.eyebrow}
        </p>
        <h2
          id="selected-work-heading"
          className={`font-light text-[var(--text-primary)] ${
            isZh
              ? "text-[22px] leading-[1.4] md:text-[26px]"
              : "text-[24px] leading-[1.3] tracking-[-0.01em] md:text-[28px]"
          }`}
        >
          {content.workSection.heading}
        </h2>
      </motion.div>

      <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {content.workSection.items.map((project) => (
          <motion.article
            key={project.slug}
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="group grid grid-cols-1 items-start gap-8 rounded-none py-12 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] md:py-16 lg:grid-cols-12 lg:px-4">
              {/* Left 1 Column: Monospace Index */}
              <div className="font-mono text-xs tabular-nums tracking-[0.12em] text-[var(--text-muted)] lg:col-span-1 lg:pt-2">
                {project.index}
              </div>

              {/* Middle 6 Columns: Title, Value Prop, Plain-Text Tags, CTAs (No Nested <a>) */}
              <div className="space-y-5 lg:col-span-6 lg:pr-6">
                <div className="space-y-1.5">
                  <h3 className="text-[24px] font-light leading-[1.3] text-[var(--text-primary)] md:text-[28px]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-opacity duration-200 hover:opacity-80"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>
                </div>

                <p
                  className={`max-w-[58ch] font-light text-[var(--text-secondary)] ${
                    isZh
                      ? "text-[15px] leading-[1.85]"
                      : "text-[15px] leading-[1.75]"
                  }`}
                >
                  {project.tagline}
                </p>

                <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                  {project.tags.join(" · ")}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] group-hover:text-[var(--text-primary)]"
                  >
                    <span>{project.ctaLabel.replace(/\s*→$/, "")}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>

                  {project.demoHost && project.demoCtaLabel ? (
                    <a
                      href={`https://${project.demoHost}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-[var(--border-hover)] pb-0.5 font-mono text-xs tracking-[0.06em] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                    >
                      {project.demoCtaLabel}
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Right 5 Columns: 16:10 Live Screenshot or Dark Monochrome Schematic */}
              <div className="lg:col-span-5">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`${project.title} — ${project.ctaLabel}`}
                  className="block overflow-hidden rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 group-hover:border-[var(--border-hover)]"
                >
                  {project.previewImage ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.previewImage}
                        alt={project.previewImageAlt ?? project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="rounded-none object-cover object-center saturate-[0.82] brightness-[0.94] transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:saturate-100 group-hover:brightness-100"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <ProjectPreviewSvg slug={project.slug} />
                    </div>
                  )}
                </Link>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {project.previewCaption}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
