import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const EASE = [0.65, 0, 0.35, 1] as const;

export function Nav() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const overlayLinksRef = useRef<HTMLDivElement>(null);
  const { location } = useRouterState();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Esc + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [open]);

  // GSAP stagger reveal of overlay links
  useEffect(() => {
    if (open && overlayLinksRef.current) {
      const items = overlayLinksRef.current.querySelectorAll("[data-overlay-link]");
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.55, ease: "power3.out", delay: 0.15 },
      );
    }
  }, [open]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-6">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="pointer-events-auto flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 sm:gap-4 sm:px-5"
          style={{
            background: "color-mix(in oklab, var(--surface-raised) 80%, transparent)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "var(--shadow-nav)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <Link
            to="/"
            className="flex items-center gap-1.5 pl-2 pr-1 text-nav-label text-[var(--ink)]"
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            am.dev
          </Link>

          <div
            className="mx-1 hidden h-5 w-px lg:block"
            style={{ background: "var(--border-subtle)" }}
          />

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = location.pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-[var(--radius-pill)] px-3 py-1.5 text-nav-label transition-colors duration-150"
                  style={{
                    color: active ? "var(--accent)" : "var(--ink)",
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="mx-1 h-5 w-px" style={{ background: "var(--border-subtle)" }} />

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            ref={triggerRef}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.nav>
      </div>

      {/* Fullscreen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ clipPath: "circle(0% at 90% 6%)", opacity: 0.6 }}
            animate={{ clipPath: "circle(150% at 90% 6%)", opacity: 1 }}
            exit={{ clipPath: "circle(0% at 90% 6%)", opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-30 flex flex-col"
            style={{ background: "var(--overlay-scrim)", backdropFilter: "blur(20px)" }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div
              ref={overlayLinksRef}
              className="flex flex-1 flex-col justify-center gap-3 px-8 pt-28 sm:px-16"
            >
              {links.map((l) => (
                <div key={l.to} data-overlay-link>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="group inline-block text-display-l transition-all duration-200 hover:text-[var(--accent)]"
                    style={{ color: "var(--ink)" }}
                  >
                    <span className="inline-block transition-all duration-200 group-hover:tracking-tighter">
                      {l.label}.
                    </span>
                  </Link>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 px-8 pb-10 sm:flex-row sm:items-end sm:justify-between sm:px-16">
              <div className="text-eyebrow text-[var(--ink-muted)]">Elsewhere</div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--ink)]">
                <a href="mailto:hello@devmaker.dev" className="hover:text-[var(--accent)]">
                  hello@devmaker.dev
                </a>
                <a href="#" className="hover:text-[var(--accent)]">
                  GitHub
                </a>
                <a href="#" className="hover:text-[var(--accent)]">
                  LinkedIn
                </a>
                <a href="#" className="hover:text-[var(--accent)]">
                  X / Twitter
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
