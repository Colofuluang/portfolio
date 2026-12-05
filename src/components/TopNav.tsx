"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { EDITORIAL_EASE } from "@/lib/motion";

export function TopNav() {
  const { locale, content, setLocale } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-white/[0.08] bg-[#0A0A0A]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 md:px-12 lg:px-16">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xs font-normal uppercase tracking-[0.18em] text-[var(--text-primary)] transition-opacity duration-200 hover:opacity-80"
          >
            {content.meta.brandName}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            <ul className="flex items-center gap-8">
              {content.nav.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group relative py-1 text-sm font-light tracking-[0.04em] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--text-primary)] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[var(--border-subtle)]"
            />

            {/* Language Switcher */}
            <div
              role="group"
              aria-label={content.nav.languageAriaLabel}
              className="flex min-w-[68px] items-center justify-center gap-2 font-mono text-xs"
            >
              <button
                type="button"
                onClick={() => setLocale("zh")}
                aria-pressed={locale === "zh"}
                className={`transition-colors duration-200 ${
                  locale === "zh"
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                中
              </button>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`transition-colors duration-200 ${
                  locale === "en"
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Resume PDF Action Button */}
            <a
              href={content.meta.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-[2px] border border-[var(--border-hover)] bg-transparent px-4 font-mono text-xs tracking-[0.08em] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent-invert-bg)] hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)] active:scale-[0.99]"
            >
              {content.nav.resumeLabel}
            </a>
          </nav>

          {/* Mobile Controls: Exposed Language Toggle + Minimal Drawer Trigger */}
          <div className="flex items-center gap-5 md:hidden">
            <div
              role="group"
              aria-label={content.nav.languageAriaLabel}
              className="flex items-center gap-1.5 font-mono text-xs"
            >
              <button
                type="button"
                onClick={() => setLocale("zh")}
                aria-pressed={locale === "zh"}
                className={`py-1 transition-colors duration-200 ${
                  locale === "zh"
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                中
              </button>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`py-1 transition-colors duration-200 ${
                  locale === "en"
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-editorial-drawer"
              aria-label={
                mobileMenuOpen
                  ? content.nav.menuCloseLabel
                  : content.nav.menuOpenLabel
              }
              className="flex h-9 w-9 flex-col items-end justify-center gap-1.5 rounded-[2px] border border-[var(--border-subtle)] px-2 text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-hover)]"
            >
              <span
                className={`block h-px w-full bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-editorial-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col justify-between bg-[#0A0A0A] px-6 py-12 md:hidden"
          >
            <nav aria-label="Mobile Primary">
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {content.nav.items.map((item, idx) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-baseline justify-between py-6 text-2xl font-light text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--text-secondary)]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4">
              <a
                href={content.meta.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center rounded-[2px] border border-[var(--border-hover)] font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
              >
                {content.nav.resumeLabel}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
