import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, VerifiedIcon } from "lucide-react";
import { AvailableBadge } from "@/components/AvailableBadge";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { Footer } from "@/components/Footer";
import { projects } from "@/data/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "dev.maker — Full-stack developer" },
      {
        name: "description",
        content: "Editorial portfolio of a full-stack MERN + Next.js developer.",
      },
    ],
  }),
  component: Home,
});

const scatter = [
  {
    gradient: "linear-gradient(135deg,#5b5bf5,#1a1a3f)",
    top: "8%",
    left: "6%",
    rot: -6,
    w: 180,
    h: 230,
    speed: 80,
    src: "/me4.png",
    isVerified: false,
  },
  {
    gradient: "linear-gradient(135deg,#fef4b7,#fef4b7)",
    top: "12%",
    right: "8%",
    rot: 5,
    w: 200,
    h: 200,
    speed: -120,
    src: "/me.jpeg",
    isVerified: true,
  },
  {
    gradient: "linear-gradient(135deg,#2fdb7a,#064e3b)",
    bottom: "20%",
    left: "10%",
    rot: 8,
    w: 160,
    h: 200,
    speed: 60,
    src: "/me3.png",
    isVerified: false,
  },
  {
    gradient: "linear-gradient(135deg,#ff8a4c,#5b1a00)",
    bottom: "14%",
    right: "12%",
    rot: -4,
    w: 220,
    h: 160,
    speed: -90,
    src: "/me2.png",
    isVerified: false,
  },
  {
    gradient: "linear-gradient(135deg,#edede8,#5b5a57)",
    top: "44%",
    right: "2%",
    rot: 7,
    w: 130,
    h: 170,
    speed: 140,
    src: "/me5.png",
    isVerified: false,
  },
] as const;

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const imgsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Name clip-path reveal
      gsap.set([line1.current, line2.current], { clipPath: "inset(0 0 100% 0)" });
      gsap.to(line1.current, {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.1,
        ease: "power3.out",
        delay: 0.1,
      });
      gsap.to(line2.current, {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.1,
        ease: "power3.out",
        delay: 0.28,
      });

      const tiles = imgsRef.current?.querySelectorAll<HTMLElement>("[data-scatter]");
      if (tiles) {
        gsap.from(tiles, {
          opacity: 0,
          y: 40,
          scale: 0.9,
          stagger: 0.08,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.6,
        });

        if (!reduced) {
          tiles.forEach((el) => {
            const speed = Number(el.dataset.speed ?? 60);
            gsap.to(el, {
              y: speed,
              ease: "none",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          });

          // Mouse-follow
          const isTouch = window.matchMedia("(hover: none)").matches;
          if (!isTouch) {
            const onMove = (e: MouseEvent) => {
              const { innerWidth: w, innerHeight: h } = window;
              const dx = (e.clientX / w - 0.5) * 2;
              const dy = (e.clientY / h - 0.5) * 2;
              tiles.forEach((el, i) => {
                const factor = ((i % 3) + 1) * 4;
                gsap.to(el, {
                  x: dx * factor,
                  duration: 0.8,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              });
              void dy;
            };
            window.addEventListener("mousemove", onMove);
            return () => window.removeEventListener("mousemove", onMove);
          }
        }
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100dvh] items-center overflow-hidden px-6 pt-32 sm:px-10"
      >
        <div ref={imgsRef} aria-hidden className="pointer-events-none absolute inset-0">
          {scatter.map((s, i) => (
            <div
              key={i}
              data-scatter
              data-speed={s.speed}
              className="absolute hidden overflow-hidden rounded-[var(--radius-card)] sm:flex items-end justify-end"
              style={{
                top: "top" in s ? s.top : undefined,
                bottom: "bottom" in s ? s.bottom : undefined,
                left: "left" in s ? s.left : undefined,
                right: "right" in s ? s.right : undefined,
                width: s.w,
                height: s.h,
                background: s.gradient,
                transform: `rotate(${s.rot}deg)`,
                willChange: "transform",
              }}
            >
              {s.isVerified && (
                <div className="absolute z-10 top-1 right-1 flex gap-1 items-center bg-blue-600/30 rounded-full p-1">
                  <VerifiedIcon className=" w-5 h-5 text-blue-700" />
                  <p className="text-xs text-blue-600">I'm Here</p>
                </div>
              )}
              <img src={s.src} alt="me" className="bg-cover translate-y-5" />
            </div>
          ))}
          {/* Mobile fallback: only 2 small tiles */}
          {scatter.slice(0, 2).map((s, i) => (
            <div
              key={i}
              data-scatter
              data-speed={s.speed}
              className="absolute flex rounded-[var(--radius-card)] sm:hidden  items-end justify-end overflow-hidden"
              style={{
                top: "top" in s ? s.top : undefined,
                bottom: "bottom" in s ? s.bottom : undefined,
                left: "left" in s ? s.left : undefined,
                right: "right" in s ? s.right : undefined,
                width: s.w,
                height: s.h,
                background: s.gradient,
                transform: `rotate(${s.rot}deg)`,
                willChange: "transform",
              }}
            >
              <img src={s.src} alt="me" className="bg-cover translate-y-5" />
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="text-white text-[var(--ink-muted)] ">Full-stack developer</div>
          <h1 className="mt-5 text-display-hero" style={{ color: "var(--ink)" }}>
            <span ref={line1} className="block overflow-hidden">
              Abdul
            </span>
            <span ref={line2} className="block overflow-hidden">
              Mateen.
            </span>
          </h1>
          <div className="mt-8 flex max-w-2xl flex-col gap-5">
            <p className="text-body-lead text-black dark:text-white">
              I build considered, fast products on the MERN stack and Next.js — from typed APIs to
              scroll-choreographed interfaces.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <AvailableBadge />
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-nav-label text-[var(--ink)] hover:text-[var(--accent)]"
              >
                See selected work <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* SELECTED WORK */}
      <section className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-eyebrow text-[var(--ink-muted)]">Selected projects</div>
              <h2 className="mt-3 text-heading-section text-[var(--ink)]">Work.</h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-nav-label text-[var(--ink)] hover:text-[var(--accent)]"
            >
              View all work <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
            {projects.slice(0, 2).map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="px-6 py-24 sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="text-eyebrow text-[var(--ink-muted)]">About</div>
            <h2 className="mt-3 text-heading-section text-[var(--ink)]">A short bio.</h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-body-lead text-[var(--ink-muted)]">
              I've spent the last eight years shipping production software — most recently leading
              frontend at a Series B fintech. I care about typed contracts, fast pages, and design
              that respects its readers.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-nav-label text-[var(--ink)] hover:text-[var(--accent)]"
            >
              More about me <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className="mx-auto max-w-7xl rounded-[var(--radius-panel)] px-8 py-20 text-center sm:px-16 sm:py-28"
          style={{ background: "var(--surface-raised)", border: "1px solid var(--border-subtle)" }}
        >
          <div className="text-eyebrow text-[var(--ink-muted)]">Contact</div>
          <h2 className="mx-auto mt-4 max-w-3xl text-display-l text-[var(--ink)]">
            Let's build something.
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--accent)] px-8 py-4 text-nav-label text-[var(--accent-ink)]"
          >
            Start a conversation <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}
