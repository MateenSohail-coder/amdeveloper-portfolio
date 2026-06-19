import { Link } from "@tanstack/react-router";
import { Github, LinkedinIcon, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="mt-20 border-t px-6 py-12 sm:px-10"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-display-l leading-none" style={{ color: "var(--ink)" }}>
            am.dev
          </div>
          <p className="mt-3 max-w-sm text-sm text-[var(--ink-muted)]">
            Full-stack engineer building considered, fast, well-typed products.
          </p>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
          <div>
            <div className="text-eyebrow text-[var(--ink-muted)]">Sitemap</div>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link to="/" className="hover:text-[var(--accent)]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[var(--accent)]">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--accent)]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-eyebrow text-[var(--ink-muted)]">Elsewhere</div>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a href="mailto:am.coders.web@gmail.com" className="hover:text-[var(--accent)]">
                  <Mail />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/MateenSohail-coder"
                  className="hover:text-[var(--accent)]"
                >
                  <Github />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/abdul-mateen-3b61173a0/"
                  className="hover:text-[var(--accent)]"
                >
                  <LinkedinIcon />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between text-caption text-[var(--ink-muted)]">
        <span>© {new Date().getFullYear()} am.dev</span>
        <span>Built with care.</span>
      </div>
    </footer>
  );
}
