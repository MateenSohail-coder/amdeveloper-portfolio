import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Footer } from "@/components/Footer";
import { VerifiedIcon } from "lucide-react";


export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — dev.maker" },
      {
        name: "description",
        content: "Background, principles, and stack of a full-stack developer.",
      },
    ],
  }),
  component: About,
});

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "HTML",
  "CSS",
  "JS",
  "MongoDB",
  "Tailwind",
  "Framer Motion",
  "GSAP",
  "Stripe",
];

const timeline = [
  {
    year: "2025 — Now",
    role: "Freelance & Independent Developer",
    org: "AI-Accelerated Client Work",
    note: "Leveraging AI tools to rapidly build production-ready MVPs, landing pages, and web apps for local and remote clients.",
  },
  {
    year: "2024 — 2025",
    role: "Independent Builder",
    org: "Self-Directed Labs",
    note: "Dedicated 12 months to intensive full-stack engineering. Built end-to-end production applications, mastered type-safe client-server APIs, and optimized web performance.",
  },
  {
    year: "2025 — Now",
    role: "BS Computer Science Student",
    org: "Virtual University of Pakistan",
    note: "Balancing academic foundations in software architecture and algorithms with self-directed production web development.",
  },
];

function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;

    (async () => {
      const gsapMod = await import("gsap");
      const ScrollTriggerMod: any = await import("gsap/ScrollTrigger");
      const ScrollTrigger =
        ScrollTriggerMod.ScrollTrigger ?? ScrollTriggerMod.default ?? ScrollTriggerMod;

      const { gsap } = gsapMod as any;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const items = timelineRef.current?.querySelectorAll<HTMLElement>("[data-tl-item]");
        items?.forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            x: -30,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
      }, timelineRef);
    })();

    return () => ctx?.revert();
  }, []);


  return (
    <>
      <section className="px-6 pb-16 pt-40 sm:px-10 sm:pt-48">
        <div className="mx-auto max-w-5xl">
          <div className="text-eyebrow text-[var(--ink-muted)]">About</div>
          <h1 className="mt-6 text-display-l text-[var(--ink)]">
            I build for the open web, with a bias toward typed contracts and considered motion.{" "}
          </h1>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          <div className="aspect-[3/4] relative rounded-[var(--radius-card)] bg-[#fef4b7]  flex items-end justify-end overflow-hidden">
            <img src="/me.jpeg" alt="" className="bg-cover " />
            <div className="absolute z-10 top-1 right-1 flex gap-1 items-center bg-blue-600/30 rounded-full p-1">
              <VerifiedIcon className=" w-5 h-5 text-blue-700" />
              <p className="text-xs text-blue-600">I'm Here</p>
            </div>
          </div>
          <div className="md:col-span-2 flex flex-col gap-6 text-[var(--ink-muted)]">
            <p>
              I'm <b>Abdul Mateen</b> — a web developer who leverages AI to supercharge development
              speed and eliminate human error. Over the past year, I have been building modern web
              applications, using AI pairs to rapidly prototype, write rigorous test suites, and
              accelerate production workflows.
            </p>
            <p>
              I care deeply about typed contracts between server and client, using automated
              validation to ensure absolute accuracy. By offloading boilerplate to AI, I spend my
              energy on high-performance architecture, considered UI motion, and frontend craft.
            </p>
            <p>
              Outside of building software, I design AI-assisted developer workflows and explore the
              intersection of automated engineering and human design.{" "}
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="text-eyebrow text-[var(--ink-muted)]">Stack</div>
          <h2 className="mt-3 text-heading-section text-[var(--ink)]">What I work with.</h2>
          <div className="mt-10 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-[var(--radius-pill)] px-4 py-2 text-nav-label text-[var(--ink)]"
                style={{
                  border: "1px solid var(--border-subtle)",
                  background: "var(--surface-raised)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="text-eyebrow text-[var(--ink-muted)]">Experience</div>
          <h2 className="mt-3 text-heading-section text-[var(--ink)]">A short history.</h2>
          <div ref={timelineRef} className="relative mt-14 pl-8">
            <div
              className="absolute bottom-0 left-2 top-0 w-px"
              style={{ background: "var(--border-subtle)" }}
            />
            <div className="flex flex-col gap-14">
              {timeline.map((t, i) => (
                <div key={i} data-tl-item className="relative">
                  <span
                    className="absolute -left-[26px] top-2 h-3 w-3 rounded-full"
                    style={{
                      background: "var(--accent)",
                      boxShadow: "0 0 0 4px var(--surface-base)",
                    }}
                  />
                  <div className="text-caption text-[var(--ink-muted)]">{t.year}</div>
                  <div className="mt-1 text-heading-card text-[var(--ink)]">{t.role}</div>
                  <div className="mt-1 text-sm text-[var(--ink-muted)]">{t.org}</div>
                  <p className="mt-3 max-w-2xl text-[var(--ink-muted)]">{t.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
