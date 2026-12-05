"use client";

import { useEffect } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { AboutContactSection } from "@/components/sections/AboutContactSection";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { content } = useLanguage();

  useEffect(() => {
    document.title = content.meta.title;
  }, [content.meta.title]);

  return (
    <main className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
      <HeroSection />
      <SelectedWorkSection />
      <ResearchSection />
      <AboutContactSection />

      <footer className="flex items-center justify-between border-t border-[var(--border-subtle)] py-10 font-mono text-xs text-[var(--text-muted)]">
        <span>{content.footer.copyright}</span>
        <a
          href="#"
          className="transition-colors duration-200 hover:text-[var(--text-primary)]"
        >
          {content.footer.backToTop}
        </a>
      </footer>
    </main>
  );
}
