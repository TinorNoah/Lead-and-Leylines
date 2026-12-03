"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "@/lib/utils";

export const ToggleGroup = ToggleGroupPrimitive.Root;

export function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      className={cn(
        "inline-flex flex-1 items-center justify-center rounded-sm px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:text-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-contrast",
        className,
      )}
      {...props}
    />
  );
}
