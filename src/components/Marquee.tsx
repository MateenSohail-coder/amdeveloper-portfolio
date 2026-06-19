import {
  Code2,
  Layers3,
  Server,
  Cog,
  Database,
  Braces,
  Wind,
  FileCode2,
  Palette,
  Brackets,
  MoveRight,
  TerminalSquare,
} from "lucide-react";

const items = [
  { label: "Next.js", icon: Layers3, color: "#ffffff" },
  { label: "React", icon: Code2, color: "#61DAFB" },
  { label: "Node.js", icon: Server, color: "#3C873A" },
  { label: "Express", icon: Cog, color: "#ffffff" },
  { label: "MongoDB", icon: Database, color: "#47A248" },
  { label: "TypeScript", icon: Braces, color: "#3178C6" },
  { label: "Tailwind", icon: Wind, color: "#38BDF8" },
  { label: "HTML", icon: FileCode2, color: "#E34F26" },
  { label: "CSS", icon: Palette, color: "#264DE4" },
  { label: "JS", icon: Brackets, color: "#F7DF1E" },
  { label: "Framer Motion", icon: MoveRight, color: "#0055FF" },
  { label: "GSAP", icon: TerminalSquare, color: "#88CE02" },
];

export function Marquee() {
  return (
    <div
      className="relative overflow-hidden border-y py-5"
      style={{
        background: "var(--surface-raised)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((item, i) => {
          const Icon = item.icon;

          return (
            <div key={i} className="flex items-center gap-3">
              <Icon size={18} color={item.color} />
              <span className="text-nav-label text-[var(--ink)]">{item.label}</span>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: item.color }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
