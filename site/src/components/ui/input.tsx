import * as React from "react";

import { cn } from "@/lib/utils";

export function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-sm border border-rule bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted/75 outline-none transition-colors focus:border-antwerp focus:ring-2 focus:ring-antwerp/20",
        className,
      )}
      {...props}
    />
  );
}
