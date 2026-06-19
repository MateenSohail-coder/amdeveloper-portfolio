import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Footer } from "@/components/Footer";
import { projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — dev.maker" },
      {
        name: "description",
        content: "A selection of full-stack work across web apps, tools, and platforms.",
      },
    ],
  }),
  component: Work,
});

const categories = ["All", "Web App", "Platform", "Tool", "Site"] as const;

function Work() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      <section className="px-6 pb-16 pt-40 sm:px-10 sm:pt-48">
        <div className="mx-auto max-w-7xl">
          <div className="text-eyebrow text-[var(--ink-muted)]">Selected work</div>
          <h1 className="mt-4 text-display-l text-[var(--ink)]">Things I've built.</h1>
          <p className="mt-6 max-w-2xl text-body-lead text-[var(--ink-muted)]">
            A representative slice — production apps, internal tools, and side projects. Click any
            card for the full story.
          </p>

          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className="rounded-[var(--radius-pill)] px-4 py-2 text-nav-label transition-colors duration-150"
                style={{
                  background: filter === c ? "var(--accent)" : "transparent",
                  color: filter === c ? "var(--accent-ink)" : "var(--ink)",
                  border:
                    filter === c ? "1px solid var(--accent)" : "1px solid var(--border-subtle)",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filtered.map((p, I) => (
            <ProjectCard key={I} project={p} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
