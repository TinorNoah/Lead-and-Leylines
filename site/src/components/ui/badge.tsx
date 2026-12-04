import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 font-sans text-xs font-medium leading-tight",
  {
    variants: {
      variant: {
        default: "border border-rule bg-surface-alt text-foreground",
        cossack: "border border-cossack/35 bg-cossack-soft text-cossack",
        antwerp: "border border-antwerp/35 bg-antwerp-soft text-antwerp",
        ocher: "border border-ocher/50 bg-ocher-soft text-ocher-deep",
        muted: "border border-rule bg-surface-alt text-muted",
        outline: "border border-rule bg-surface text-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
