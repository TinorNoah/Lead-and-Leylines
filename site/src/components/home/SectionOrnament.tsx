import type { DualityMode } from "@/lib/preferences";

export function SectionOrnament({
  mode,
  code,
}: {
  mode: DualityMode;
  code: string;
}) {
  if (mode === "lead") {
    return (
      <div aria-hidden="true" className="flex items-center gap-3 py-1">
        <div className="flex flex-1 items-center">
          <span className="h-2 w-px bg-accent" />
          <span className="h-px flex-1 bg-rule" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
          SEC // {code}
        </span>
        <div className="flex flex-1 items-center">
          <span className="h-px flex-1 bg-rule" />
          <span className="h-2 w-px bg-accent" />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex items-center gap-4 py-2 text-accent/55">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-rule-strong to-accent/40" />
      <svg viewBox="0 0 28 20" className="h-4 w-7 shrink-0">
        <circle cx="5" cy="10" r="1.5" fill="currentColor" opacity="0.7" />
        <path d="M14 2 L16.8 8 L22.5 10 L16.8 12 L14 18 L11.2 12 L5.5 10 L11.2 8 Z" fill="currentColor" />
        <circle cx="23" cy="10" r="1.5" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-rule-strong to-accent/40" />
    </div>
  );
}
