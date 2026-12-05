"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { VisualNotesContent } from "@/content/types";
import { EDITORIAL_EASE } from "@/lib/motion";

interface VisualNotesGalleryProps {
  data: VisualNotesContent;
}

export function VisualNotesGallery({ data }: VisualNotesGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = data.photos.length;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? data.photos[activeIndex] : null;

  return (
    <div className="space-y-8 border-t border-[var(--border-subtle)] pt-14">
      <div className="space-y-2.5">
        <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
          {data.eyebrow}
        </h3>
        <p className="max-w-[58ch] text-sm font-light leading-[1.8] text-[var(--text-secondary)]">
          {data.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {data.photos.map((photo, index) => (
          <figure key={photo.id} className="space-y-3">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={photo.caption}
              className="group relative block aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-colors duration-200 hover:border-[var(--border-hover)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-none object-cover saturate-[0.75] brightness-[0.92] transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:saturate-100 group-hover:brightness-100"
              />
            </button>
            <figcaption className="font-mono text-xs tracking-[0.08em] text-[var(--text-muted)]">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Minimal Dark Lightbox (100% Original Color + Prev/Next + Esc) */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/92 p-4 md:p-10"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="flex w-full max-w-[1160px] cursor-default flex-col gap-4 border border-[var(--border-hover)] bg-[#0E0E0E] p-4 md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--text-muted)]">
                <span>{activePhoto.caption}</span>
                <div className="flex items-center gap-3">
                  <span className="tabular-nums">
                    {activePhoto.index} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={data.prevLabel}
                    className="rounded-[2px] border border-[var(--border-hover)] px-3 py-1 text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={data.nextLabel}
                    className="rounded-[2px] border border-[var(--border-hover)] px-3 py-1 text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label={data.closeLabel}
                    className="rounded-[2px] border border-[var(--border-hover)] px-3 py-1 text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--accent-invert-bg)] hover:text-[var(--accent-invert-text)]"
                  >
                    ESC
                  </button>
                </div>
              </div>

              <div className="relative aspect-[3/2] max-h-[75vh] w-full overflow-hidden bg-[#0A0A0A]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="92vw"
                  className="object-contain saturate-100 brightness-100"
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
