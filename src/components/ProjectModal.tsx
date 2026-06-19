import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "@/data/projects";

interface Props {
  project: Project | null;
  onClose: () => void;
}

const EASE = [0.65, 0, 0.35, 1] as const;

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{ background: "var(--overlay-scrim)", backdropFilter: "blur(12px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[var(--radius-panel)] bg-[var(--surface-raised)] shadow-card"
            style={{ border: "1px solid var(--border-subtle)" }}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-base)] text-[var(--ink)] hover:text-[var(--accent)]"
            >
              <X size={16} />
            </button>
            <div className="aspect-[16/9] w-full" style={{ background: project.gradient }} />
            <div className="p-6 sm:p-10">
              <div className="text-eyebrow text-[var(--ink-muted)]">
                {project.category} · {project.year}
              </div>
              <h2 className="mt-2 text-heading-section text-[var(--ink)]">{project.title}</h2>
              <p className="mt-4 text-body-lead text-[var(--ink-muted)]">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-[var(--radius-pill)] px-3 py-1 text-caption text-[var(--ink)]"
                    style={{ border: "1px solid var(--border-subtle)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--accent)] px-6 py-3 text-nav-label text-[var(--accent-ink)]"
                  >
                    Live demo <ExternalLink size={14} />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-nav-label text-[var(--ink)]"
                    style={{ border: "1px solid var(--border-subtle)" }}
                  >
                    Repository <Github size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
