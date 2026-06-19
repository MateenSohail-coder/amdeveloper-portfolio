import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90",
  secondary:
    "bg-transparent text-[var(--ink)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
  ghost:
    "bg-transparent text-[var(--ink-muted)] hover:text-[var(--accent)]",
};

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ variant = "primary", className, children, ...rest }, ref) => (
    <button
      ref={ref}
      {...rest}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-7 py-[15px] text-nav-label transition-all duration-150",
        styles[variant],
        className,
      )}
    >
      {children}
    </button>
  ),
);
Button.displayName = "Button";
