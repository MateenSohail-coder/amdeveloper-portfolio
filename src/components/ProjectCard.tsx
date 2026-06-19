"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  onClick?: () => void;
}

// Matches Tailwind's `md` breakpoint — below this we treat the card as "mobile"
// and skip the GSAP hover/tilt choreography entirely, showing info by default.
const DESKTOP_QUERY = "(min-width: 768px)";

export function ProjectCard({ project, onClick }: Props) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);

  // Track viewport so we know whether to run the GSAP hover logic at all.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    setIsDesktop(mq.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const overlay = overlayRef.current;
    const dock = dockRef.current;
    if (!card || !image || !overlay || !dock) return;

    // Mobile/tablet: no hover choreography at all. Reset any GSAP-applied
    // transforms/positions so the overlay + dock sit in their natural,
    // always-visible CSS position (handled by the className below) and bail
    // out before attaching any pointer listeners.
    if (!isDesktop) {
      gsap.set(overlay, { clearProps: "all" });
      gsap.set(dock, { clearProps: "all" });
      gsap.set(image, { clearProps: "all" });
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Overlay + dock are positioned with GSAP set() so Framer's initial
    // mount animation doesn't fight with hover state on first render.
    gsap.set(overlay, { y: "60%" });
    gsap.set(dock, { y: 12, opacity: 0 });

    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(overlay, { y: "0%", duration: 0.4, ease: "power3.out" }, 0).to(
      dock,
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      0.05,
    );

    const maxTilt = 4; // degrees — kept small so it reads as "alive", not gimmicky
    const handlePointerMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(image, {
        rotateX: -py * maxTilt,
        rotateY: px * maxTilt,
        scale: 1.03,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleEnter = () => tl.play();
    const handleLeave = () => {
      tl.reverse();
      gsap.to(image, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    card.addEventListener("pointerenter", handleEnter);
    card.addEventListener("pointerleave", handleLeave);
    card.addEventListener("pointermove", handlePointerMove);

    return () => {
      card.removeEventListener("pointerenter", handleEnter);
      card.removeEventListener("pointerleave", handleLeave);
      card.removeEventListener("pointermove", handlePointerMove);
      tl.kill();
    };
  }, [isDesktop]);

  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <motion.button
      ref={cardRef}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] text-left"
      style={{
        border: "1px solid var(--border-subtle)",
        aspectRatio: "4 / 3",
        perspective: "800px",
      }}
    >
      {/* Image layer — this IS the card now, not a thumbnail above text */}
      <div
        ref={imageRef}
        className="absolute inset-0 overflow-hidden"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title || "Project"}
            className="w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full" style={{ background: project.gradient }} />
        )}
      </div>

      {/* Always-visible eyebrow, top-left — survives even without hover */}
      <div
        className="absolute left-4 top-4 text-eyebrow"
        style={{
          color: "rgba(255,255,255,0.9)",
          textShadow: "0 1px 8px rgba(0,0,0,0.35)",
        }}
      >
        {project.category} · {project.year}
      </div>

      {/*
        Bottom scrim overlay.
        - Desktop (md+): GSAP drives a hidden -> hover-revealed slide-up (handled in the effect above).
        - Mobile/tablet: no GSAP transform is applied (cleared in the effect above),
          so it just renders in its normal static position — info visible by default, no tap/hover needed.
      */}
      <div
        ref={overlayRef}
        className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-12 md:pt-12"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0) 100%)",
        }}
      >
        <h3 className="text-heading-card" style={{ color: "#fff" }}>
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
          {project.blurb}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-[var(--radius-pill)] px-2.5 py-1 text-caption"
              style={{
                border: "1px solid rgba(255,255,255,0.3)",
                color: "rgba(255,255,255,0.85)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action dock — live preview + source, independent of card onClick */}
        <div ref={dockRef} className="mt-4 flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stop}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1.5 text-caption font-medium transition-colors"
              style={{
                background: "rgba(255,255,255,0.95)",
                color: "#111",
              }}
            >
              <ExternalLinkIcon />
              Live preview
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stop}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1.5 text-caption font-medium transition-colors"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.4)",
                color: "#fff",
              }}
            >
              <GitHubIcon />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.button>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.72-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.69.42.36.78 1.07.78 2.16 0 1.56-.01 2.81-.01 3.2 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
    </svg>
  );
}
