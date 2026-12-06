"use client";

import { useEffect, useRef } from "react";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Full-screen project reader. The ring keeps its own canvas behind this;
 * the overlay is a sibling, so wheel and drag here never reach the carousel.
 */
export default function ProjectView({ project, index, total, onClose }) {
  const rootRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    // Where the focus came from, so closing puts it back on the card or the
    // list item that opened the reader instead of dropping it on <body>.
    const opener = document.activeElement;

    const focusables = () =>
      [...rootRef.current.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")].filter(
        (el) => el.getClientRects().length > 0,
      );

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // The overlay covers the ring, so Tab must not walk out into the page
      // behind it.
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    // The ring page cannot scroll, so the overlay owns the scroll position.
    rootRef.current?.scrollTo(0, 0);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  if (!project) return null;

  // hero is the cover without the ring card's 3:2 letterbox, so the reader
  // never shows padding bars around the first image.
  const images = [project.hero ?? project.cover, ...project.pages];

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} — project preview`}
      onWheel={(e) => e.stopPropagation()}
      className="project-view fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#fafafa] text-[#0a0a0a]"
      style={{ fontFamily: '"Satoshi", ui-sans-serif, system-ui, sans-serif' }}
    >
      <header className="sticky top-0 z-10 border-b border-black/10 bg-[#fafafa]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <div className="flex min-w-0 items-baseline gap-3">
            <span
              className="shrink-0 text-[11px] tracking-[0.08em] text-black/45"
              style={{ fontFamily: '"Geist", ui-monospace, monospace' }}
            >
              {pad(index + 1)} / {pad(total)}
            </span>
            <span className="truncate text-[13px] tracking-[0.01em]">{project.name}</span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group flex shrink-0 items-center gap-2 rounded-full border border-black/25 px-4 py-1.5 text-[12px] tracking-[0.02em] transition-colors hover:border-black hover:bg-black hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Close
            <span aria-hidden="true" className="text-[15px] leading-none">
              ×
            </span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <div className="mb-10 flex flex-col gap-4 border-b border-black/10 pb-8 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="mb-4 text-[11px] uppercase tracking-[0.14em] text-black/45"
              style={{ fontFamily: '"Geist", ui-monospace, monospace' }}
            >
              {project.type}
              {project.year ? ` — ${project.year}` : ""}
            </p>
            <h1 className="max-w-[18ch] text-[clamp(34px,6vw,76px)] font-normal leading-[0.95] tracking-[-0.035em]">
              {project.name}
            </h1>
          </div>
          <p
            className="shrink-0 text-[11px] tracking-[0.06em] text-black/45"
            style={{ fontFamily: '"Geist", ui-monospace, monospace' }}
          >
            {pad(images.length)} IMAGES
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {images.map((src, i) => (
            <figure key={src} className="m-0">
              <figcaption
                className="mb-2 flex items-baseline justify-between text-[10px] tracking-[0.08em] text-black/35"
                style={{ fontFamily: '"Geist", ui-monospace, monospace' }}
              >
                <span>{pad(i + 1)}</span>
                <span>{i === 0 ? "COVER" : ""}</span>
              </figcaption>
              {/* Plain img on purpose: every page keeps its own intrinsic
                  size, and next/image would want dimensions up front for all
                  136 files. The assets are already WebP at 1600px. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${project.name} — ${pad(i + 1)}`}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="block h-auto w-full bg-[#f0f0ee]"
              />
            </figure>
          ))}
        </div>

        <footer className="mt-16 flex items-center justify-between border-t border-black/10 pt-6">
          <span
            className="text-[10px] uppercase tracking-[0.14em] text-black/35"
            style={{ fontFamily: '"Geist", ui-monospace, monospace' }}
          >
            {project.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-[12px] tracking-[0.02em] underline underline-offset-4 hover:no-underline"
          >
            Back to the ring
          </button>
        </footer>
      </main>
    </div>
  );
}
