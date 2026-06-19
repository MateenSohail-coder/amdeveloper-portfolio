import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { AvailableBadge } from "@/components/AvailableBadge";
import { Footer } from "@/components/Footer";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Loader,
  Mail,
  MapPin,
  Paperclip,
  Verified,
  X,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — dev.maker" },
      { name: "description", content: "Get in touch about projects, collaboration, or work." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setname] = useState<string>("");
  const [email, setemail] = useState<string>("");
  const [message, setmessage] = useState<string>("");
  const [isloading, setisloading] = useState(false);
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICEID;
  const tempId1 = import.meta.env.VITE_EMAILJS_TEMPID;
  const tempId2 = import.meta.env.VITE_EMAILJS_TEMPID2;
  const publicId = import.meta.env.VITE_EMAILJS_PUBLICID;
  const date = new Date().toISOString().split("T")[0];
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setisloading(true);

    const templateParams = { name, email, message, date };
    const options = { publicKey: publicId };

    try {
      await emailjs.send(serviceId, tempId1, templateParams, options);
      await emailjs.send(serviceId, tempId2, templateParams, options);

      setSent(true);
    } catch (error) {
      console.error("Email failed to send:", error);
    } finally {
      setisloading(false);
      setemail("");
      setname("");
      setmessage("");
      toast.success("Message Sended Successfully");
    }
  }

  return (
    <>
      <Toaster />
      <section className="relative overflow-hidden px-6 pb-16 pt-40 sm:px-10 sm:pt-48">
        {/* decorative scattered shapes */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-25">
          <div
            className="absolute right-[6%] top-[12%] overflow-hidden hidden h-44 w-44 rounded-[var(--radius-card)] sm:block"
            style={{
              background: "linear-gradient(135deg,#5b5bf5,#1a1a3f)",
              transform: "rotate(8deg)",
            }}
          >
            <img src="/me5.png" alt="" className="bg-cover translate-y-10" />
          </div>
          <div
            className="absolute bottom-[8%] left-[4%] hidden overflow-hidden h-32 w-44 rounded-[var(--radius-card)] sm:block"
            style={{
              background: "linear-gradient(135deg,#e8d5a0,#a86a3a)",
              transform: "rotate(-6deg)",
            }}
          >
            <img src="/me2.png" alt="" className="bg-cover translate-y-1" />
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="text-eyebrow text-[var(--ink-muted)]">Get in touch</div>
          <h1 className="mt-5 text-display-l text-[var(--ink)]">Let's talk.</h1>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <AvailableBadge />
            <span className="text-sm text-[var(--ink-muted)]">Typical reply within 24 hours.</span>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                boxShadow: "0 10px 40px -10px var(--surface-raised)",
              }}
              transition={{
                duration: 0.6,
                ease: [0.34, 1.56, 0.64, 1], // bounce effect
              }}
              className="rounded-[var(--radius-panel)] p-10 text-center flex flex-col items-center gap-3"
              style={{
                background: "var(--surface-raised)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              {/* Animated badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.1,
                  duration: 0.4,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="text-eyebrow text-[var(--ink-muted)]"
              >
                Thanks
              </motion.div>

              {/* Animated checkmark/Verified icon with bounce + glow */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.2,
                  duration: 0.5,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    filter: [
                      "drop-shadow(0 0 0px var(--ink))",
                      "drop-shadow(0 0 12px var(--ink))",
                      "drop-shadow(0 0 0px var(--ink))",
                    ],
                  }}
                  transition={{
                    delay: 0.5,
                    duration: 1.2,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                  }}
                >
                  <Verified className="dark:text-white text-black w-20 h-20" />
                </motion.div>
              </motion.div>

              {/* Title with subtle slide + fade */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-heading-section text-[var(--ink)]"
              >
                Message received.
              </motion.h2>

              {/* Lead text with staggered fade */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="text-body-lead text-[var(--ink-muted)]"
              >
                I'll get back to you shortly.
              </motion.p>

              {/* Optional success pulse line at bottom */}
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "60%", opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="h-1 rounded-full"
                style={{
                  background: "linear-gradient(90deg, var(--ink) 0%, var(--ink-muted) 100%)",
                }}
              />
            </motion.div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="flex flex-col gap-6 rounded-[var(--radius-panel)] p-8 sm:p-10"
              style={{
                background: "var(--surface-raised)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <Field label="Your name" id="name">
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                  required
                  disabled={isloading}
                  className="input-field disabled:cursor-not-allowed"
                  placeholder="AM Dev"
                />
              </Field>
              <Field label="Email" id="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                  required
                  disabled={isloading}
                  className="input-field disabled:cursor-not-allowed"
                  placeholder="am@dev.com"
                />
              </Field>
              <Field label="Message" id="message">
                <textarea
                  id="message"
                  name="message"
                  required
                  value={message}
                  onChange={(e) => setmessage(e.target.value)}
                  disabled={isloading}
                  rows={6}
                  className="input-field disabled:cursor-not-allowed resize-none"
                  placeholder="A few lines about your project."
                />
              </Field>

              <button
                type="submit"
                disabled={isloading}
                className="mt-2 inline-flex disabled:cursor-not-allowed items-center justify-center self-start rounded-[var(--radius-pill)] bg-[var(--accent)] px-8 py-4 text-nav-label text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                {isloading ? (
                  <div className="flex items-center justify-center gap-2 font-medium">
                    <Loader className="w-5 h-5 text-black animate-spin" />
                    Sending...
                  </div>
                ) : (
                  "Send message"
                )}
              </button>
            </form>
          )}

          <aside
            className="
    flex flex-col gap-10 p-8
    rounded-lg
    border

    bg-white
    border-slate-200

    dark:bg-[#161614]
    dark:border-zinc-900

    transition-all duration-300
  "
          >
            {/* Direct Contact */}
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-500">
                <Mail className="w-4 h-4 text-[#7B7BFF]" />
                Direct
              </div>

              <a
                href="mailto:am.coders.web@gmail.com"
                className="
        mt-4 block
        text-xl font-medium

        text-slate-950
        dark:text-white

        hover:text-[#7B7BFF]
        transition-colors
      "
              >
                am.coders.web@gmail.com
              </a>

              <div className="mt-4 h-px bg-slate-200 dark:bg-zinc-900" />
            </div>

            {/* Elsewhere */}
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-500">
                <span className="h-2 w-2 bg-[#7B7BFF]" />
                Elsewhere
              </div>

              <div className="mt-5 space-y-2">
                {[
                  {
                    icon: Github,
                    name: "GitHub",
                    href: "https://github.com/MateenSohail-coder",
                  },
                  {
                    icon: Linkedin,
                    name: "LinkedIn",
                    href: "https://www.linkedin.com/in/abdul-mateen-3b61173a0/",
                  },
                  {
                    icon: Globe,
                    name: "Read.cv",
                    href: "https://read.cv/yourusername",
                  },
                ].map((site) => (
                  <a
                    key={site.name}
                    href={site.href}
                    className="
            group
            flex items-center justify-between
            px-4 py-3

            rounded-md
            border

            border-slate-200
            bg-slate-50

            dark:border-zinc-900
            dark:bg-zinc-950

            hover:border-[#7B7BFF]/40
            hover:bg-[#7B7BFF]/5
              dark:hover:border-[#7B7BFF]/40
            dark:hover:bg-[#7B7BFF]/5

            transition-all duration-300
          "
                  >
                    <div className="flex items-center gap-3">
                      <site.icon
                        className="
                w-4 h-4

                text-slate-700
                dark:text-zinc-300
dark:group-hover:text-[#7B7BFF]
                group-hover:text-[#7B7BFF]
              "
                      />

                      <span className="text-slate-900 dark:text-white">{site.name}</span>
                    </div>

                    <ArrowUpRight
                      className="
              w-4 h-4

              text-slate-400
              dark:text-zinc-600
dark:group-hover:text-[#7B7BFF]
group-hover:scale-[1.2] transition-all
group-hover:rotate-30
              group-hover:text-[#7B7BFF]
              transition-colors
            "
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-500">
                <MapPin className="w-4 h-4 text-[#7B7BFF]" />
                Based In
              </div>

              <div
                className="
        mt-4
        p-4
        rounded-md
        border

        border-slate-200
        bg-slate-50

        dark:border-zinc-900
        dark:bg-zinc-950
      "
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-[#7B7BFF]" />

                  <span className="font-medium text-slate-900 dark:text-white">
                    Lahore, Punjab, PK
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-500 dark:text-zinc-500">
                  Working globally (UTC±0 → UTC−8)
                </p>
              </div>
            </div>

            {/* Status */}
            <div
              className="
      rounded-md
      border
      p-4

      border-[#7B7BFF]/20
      bg-[#7B7BFF]/5
    "
            >
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#7B7BFF] animate-pulse" />

                <span className="text-slate-900 dark:text-white">
                  Available for selected projects
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />

      <style>{`
        .input-field {
          width: 100%;
          background: var(--surface-base);
          color: var(--ink);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-control);
          padding: 14px 16px;
          font-family: var(--font-body);
          font-size: 15px;
          transition: border-color 150ms var(--ease-signature), box-shadow 150ms var(--ease-signature);
        }
        .input-field::placeholder { color: var(--ink-muted); }
        .input-field:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px color-mix(in oklab, var(--accent) 25%, transparent); }
      `}</style>
    </>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-eyebrow text-[var(--ink-muted)]">
        {label}
      </label>
      {children}
    </div>
  );
}
