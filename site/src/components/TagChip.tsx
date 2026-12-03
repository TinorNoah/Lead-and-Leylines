"use client";

import { memo } from "react";

import { cn } from "@/lib/utils";

type Props = {
  tag: string;
  count?: number;
  active?: boolean;
  title?: string;
  onClick: () => void;
};

export const TagChip = memo(function TagChip({ tag, count, active, title, onClick }: Props) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-[24px] items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[11px] transition-colors",
        active
          ? "border-accent bg-accent text-accent-contrast"
          : "border-rule bg-surface text-muted hover:border-rule-strong hover:text-foreground",
      )}
    >
      <span>#{tag}</span>
      {typeof count === "number" ? (
        <span className={active ? "opacity-85" : "opacity-65"}>{count}</span>
      ) : null}
    </button>
  );
});
