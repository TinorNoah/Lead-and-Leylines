"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type ToggleGroupContextValue = {
  value: string;
  onValueChange: (value: string) => void;
};

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

export function ToggleGroup({
  type: _type,
  value = "",
  onValueChange,
  className,
  children,
}: {
  type?: "single";
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  void _type;
  const ctx = React.useMemo(
    () => ({
      value,
      onValueChange: onValueChange ?? (() => {}),
    }),
    [value, onValueChange],
  );

  return (
    <ToggleGroupContext.Provider value={ctx}>
      <div role="radiogroup" className={className}>
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}

export function ToggleGroupItem({
  value,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "type" | "value"> & {
  value: string;
}) {
  const ctx = React.useContext(ToggleGroupContext);
  const active = ctx?.value === value;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      data-state={active ? "on" : "off"}
      onClick={() => ctx?.onValueChange(value)}
      className={cn(
        "inline-flex flex-1 cursor-pointer items-center justify-center rounded-sm px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:text-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-contrast",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
