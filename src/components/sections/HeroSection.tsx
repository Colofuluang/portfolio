"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { fadeUpVariant, staggerContainerVariant } from "@/lib/motion";

export function HeroSection() {
  const { locale, content } = useLanguage();
  const isZh = locale === "zh";

  return (
    <section
      aria-label="Introduction"
      className="grid min-h-[calc(100vh-72px)] grid-cols-1 items-center gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-16"
    >
      {/* Left 5 Columns: Original Monochrome-Toned Photograph */}
      <motion.figure
        variants={fadeUpVariant}
        initial="hidden"
        animate="visible"
        className="relative overflow-hidden rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-5"
      >
        <div className="relative aspect-[3/4] w-full lg:aspect-[4/5]">
          <Image
            src="/photos/hero-waterfall.webp"
            alt={content.hero.heroImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="rounded-none object-cover object-bottom saturate-[0.85] contrast-[1.05] brightness-[0.95]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
          />
        </div>
        <figcaption className="pointer-events-none absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-secondary)]">
          {content.hero.figureCaption}
        </figcaption>
      </motion.figure>

      {/* Right 7 Columns: Editorial Statement, Narrative, Signature, Minimal Links */}
      <motion.div
        variants={staggerContainerVariant}
        initial="hidden"
        animate="visible"
        className="space-y-8 lg:col-span-7 lg:pl-4"
      >
        <motion.p
          variants={fadeUpVariant}
          className={`font-mono text-xs uppercase text-[var(--text-muted)] ${
            isZh ? "tracking-[0.08em]" : "tracking-[0.15em]"
          }`}
        >
          {content.hero.eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUpVariant}
          className={`font-light text-[var(--text-primary)] ${
            isZh
              ? "max-w-[20ch] text-[30px] leading-[1.38] tracking-[-0.01em] md:text-[38px]"
              : "max-w-[22ch] text-[36px] leading-[1.22] tracking-[-0.02em] md:text-[44px]"
          }`}
        >
          {content.hero.headline}
        </motion.h1>

        <motion.div
          variants={fadeUpVariant}
          className={`max-w-[58ch] space-y-6 font-light text-[var(--text-secondary)] ${
            isZh
              ? "text-[15px] leading-[1.85] md:text-[16px]"
              : "text-[15px] leading-[1.75] md:text-[16px]"
          }`}
        >
          {content.hero.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.div>

        <motion.div variants={fadeUpVariant} className="space-y-1.5 pt-2">
          <p className="text-[20px] font-light italic leading-[1.3] text-[var(--text-primary)]">
            {content.hero.signature}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
            {content.hero.roleLabel}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          className="flex flex-wrap items-center gap-8 pt-2 text-sm"
        >
          <a
            href="#work"
            className="group relative py-1 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
          >
            {content.hero.primaryCta}
            <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--border-hover)] transition-colors duration-200 group-hover:bg-[var(--text-primary)]" />
          </a>

          <a
            href={content.meta.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative py-1 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
          >
            {content.hero.secondaryCta}
            <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--border-hover)] transition-colors duration-200 group-hover:bg-[var(--text-primary)]" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
