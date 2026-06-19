export function AvailableBadge() {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3.5 py-1.5 text-badge"
      style={{
        background: "var(--status-positive-bg)",
        color: "var(--status-positive)",
      }}
    >
      <span
        className="block h-2 w-2 rounded-full"
        style={{
          background: "var(--status-positive)",
          animation: "pulse-dot 1.6s var(--ease-signature) infinite",
        }}
      />
      Available for work
    </span>
  );
}
