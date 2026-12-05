import { ChevronDown } from "lucide-react";

import type { ModeHomeCopy } from "@/content/homeModes";
import { FAQ_ITEMS, PACK_CREDITS } from "@/content/packStory";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["faq"];
};

export function FaqCreditsSection({ mode, copy }: Props) {
  const isLead = mode === "lead";

  return (
    <section
      id="faq-credits"
      aria-labelledby="faq-heading"
      className={cn(
        "cv-section grid grid-cols-1 gap-8",
        isLead ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.95fr_1.05fr] lg:gap-12",
      )}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
          <h2 id="faq-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {copy.title}
          </h2>
        </div>

        <div className={cn(isLead ? "space-y-2.5" : "divide-y divide-rule border-y border-rule")}>
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className={cn(
                "group",
                isLead
                  ? "mode-card border border-rule bg-surface px-4 py-3 open:border-accent-border"
                  : "py-3.5",
              )}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-medium text-foreground">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p
                className={cn(
                  "mt-2.5 text-sm leading-relaxed text-muted",
                  isLead ? "border-t border-rule/80 pt-2.5" : "border-l-2 border-accent/60 pl-3.5",
                )}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            Attribution &amp; License
          </p>
          <h3 className="mode-display text-2xl text-foreground sm:text-3xl">
            {copy.creditsTitle}
          </h3>
        </div>

        <div className={cn(isLead ? "space-y-3" : "space-y-4 border-l border-rule pl-5")}>
          {PACK_CREDITS.map((credit) => (
            <a
              key={credit.name}
              href={credit.link}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "block transition-colors",
                isLead
                  ? "mode-card border border-rule bg-surface p-4 hover:border-accent-border"
                  : "py-1 hover:text-accent-text",
              )}
            >
              <div className="font-mono text-xs uppercase tracking-wider text-accent-text">
                {credit.role}
              </div>
              <div className={cn("mt-1 font-display text-xl text-foreground", !isLead && "italic")}>
                {credit.name}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{credit.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
