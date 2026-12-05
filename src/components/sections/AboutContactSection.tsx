"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VisualNotesGallery } from "@/components/sections/VisualNotesGallery";
import { useLanguage } from "@/context/LanguageContext";
import { EDITORIAL_EASE, fadeUpVariant, viewportConfig } from "@/lib/motion";

// Reconstruct phone segments strictly on client interaction so plaintext never exists in SSR HTML / initial DOM.
const PHONE_PART_CODES: readonly (readonly number[])[] = [
  [49, 56, 55],
  [53, 56, 55, 52],
  [51, 51, 53, 48],
];

function decodePhone(): { display: string; raw: string } {
  const parts = PHONE_PART_CODES.map((group) =>
    group.map((code) => String.fromCharCode(code)).join("")
  );
  return {
    display: parts.join(" "),
    raw: parts.join(""),
  };
}

export function AboutContactSection() {
  const { locale, content } = useLanguage();
  const isZh = locale === "zh";
  const about = content.aboutSection;

  const [revealedPhone, setRevealedPhone] = useState<{
    display: string;
    raw: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 1800);
  }, []);

  const copyText = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(about.contact.copiedToast);
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast(about.contact.copiedToast);
      }
    },
    [about.contact.copiedToast, showToast]
  );

  const handleRevealPhone = useCallback(() => {
    setRevealedPhone(decodePhone());
  }, []);

  const githubHref = `https://${about.contact.githubHandle}`;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border-subtle)] py-24 md:py-36"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-20"
      >
        {/* Section Header */}
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
            {about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className={`font-light text-[var(--text-primary)] ${
              isZh
                ? "text-[22px] leading-[1.4] md:text-[26px]"
                : "text-[24px] leading-[1.3] tracking-[-0.01em] md:text-[28px]"
            }`}
          >
            {about.heading}
          </h2>
        </div>

        {/* Upper Half: 2-Column Education & Honors */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
              {about.educationTitle}
            </h3>
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {about.education.map((edu) => (
                <div key={edu.period} className="space-y-2 py-6">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-lg font-light text-[var(--text-primary)]">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {edu.period}
                    </p>
                  </div>
                  <p className="text-sm font-normal text-[var(--text-secondary)]">
                    {edu.degree}
                  </p>
                  <p className="max-w-[58ch] text-sm font-light leading-[1.8] text-[var(--text-secondary)]">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
              {about.honorsTitle}
            </h3>
            <ul className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {about.honors.map((honor) => (
                <li
                  key={honor}
                  className="py-4 text-sm font-light leading-[1.7] text-[var(--text-secondary)]"
                >
                  {honor}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Plain-Text Capability Groups (No Progress Bars / No Pills) */}
        <div className="space-y-8 border-t border-[var(--border-subtle)] pt-14">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
            {about.capabilitiesTitle}
          </h3>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {about.capabilities.map((group) => (
              <div key={group.index} className="space-y-4">
                <p className="font-mono text-xs tracking-[0.12em] text-[var(--text-muted)]">
                  {group.index}
                </p>
                <h4 className="text-base font-normal text-[var(--text-primary)]">
                  {group.title}
                </h4>
                <ul className="space-y-2.5 text-sm font-light leading-[1.75] text-[var(--text-secondary)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Restrained Visual Notes / Photography Gallery */}
        <VisualNotesGallery data={about.visualNotes} />

        {/* Lower Half: Large Editorial Contact List */}
        <div className="space-y-6 border-t border-[var(--border-subtle)] pt-14">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
            {about.contactEyebrow}
          </p>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {/* Row 1: Resume PDF */}
            <a
              href={content.meta.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-2 py-6 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-baseline sm:px-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {about.contact.resumeLabel}
              </span>
              <span className="text-lg font-light text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)] md:text-xl">
                {about.contact.resumeAction}
              </span>
            </a>

            {/* Row 2: GitHub */}
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-2 py-6 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-baseline sm:px-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {about.contact.githubLabel}
              </span>
              <span className="font-mono text-base font-light text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)] md:text-lg">
                {about.contact.githubHandle} ↗
              </span>
            </a>

            {/* Row 3: Email (Display + Click to Copy) */}
            <button
              type="button"
              onClick={() => copyText(about.contact.emailAddress)}
              className="group flex w-full flex-col justify-between gap-2 py-6 text-left transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-baseline sm:px-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {about.contact.emailLabel}
              </span>
              <span className="flex flex-wrap items-baseline gap-4">
                <span className="font-mono text-base font-light text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)] md:text-lg">
                  {about.contact.emailAddress}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-secondary)]">
                  [{about.contact.copyHint}]
                </span>
              </span>
            </button>

            {/* Row 4: Phone (Hidden by Default -> Click to Reveal -> Copy + Mobile tel:) */}
            <div className="flex flex-col justify-between gap-3 py-6 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-baseline sm:px-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {about.contact.phoneLabel}
              </span>

              {!revealedPhone ? (
                <button
                  type="button"
                  onClick={handleRevealPhone}
                  className="w-fit border-b border-[var(--border-hover)] pb-0.5 text-base font-light text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] md:text-lg"
                >
                  {about.contact.revealPhoneCta}
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <span className="font-mono text-base font-light tabular-nums text-[var(--text-primary)] md:text-lg">
                    {revealedPhone.display}
                  </span>

                  <button
                    type="button"
                    onClick={() => copyText(revealedPhone.raw)}
                    className="rounded-[2px] border border-[var(--border-hover)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-invert-bg)] hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
                  >
                    {about.contact.copyHint}
                  </button>

                  <a
                    href={`tel:${revealedPhone.raw}`}
                    className="border-b border-[var(--border-hover)] pb-0.5 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] md:hidden"
                  >
                    {about.contact.callPhoneCta}
                  </a>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Minimal Monochrome Toast (1.8s auto-dismiss) */}
      <AnimatePresence>
        {toastMessage ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-[2px] border border-[var(--border-hover)] bg-[#141414] px-5 py-2.5 font-mono text-xs tracking-[0.08em] text-[var(--status-success)]"
          >
            {toastMessage}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
