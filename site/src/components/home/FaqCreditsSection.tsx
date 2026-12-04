import { ChevronDown } from "lucide-react";

import type { ModeCopy } from "@/content/modes";
import { FAQ_ITEMS, PACK_CREDITS } from "@/content/packStory";

type Props = {
  copy: ModeCopy["home"]["faq"];
};

export function FaqCreditsSection({ copy }: Props) {
  return (
    <section aria-labelledby="faq-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
          <h2 id="faq-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {copy.title}
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="mode-card group border border-rule bg-surface px-4 py-3 open:border-accent-border"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-medium text-foreground">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-2.5 border-t border-rule/80 pt-2.5 text-sm leading-relaxed text-muted">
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

        <div className="space-y-3">
          {PACK_CREDITS.map((credit) => (
            <a
              key={credit.name}
              href={credit.link}
              target="_blank"
              rel="noreferrer"
              className="mode-card block border border-rule bg-surface p-4 transition-colors hover:border-accent-border"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-accent-text">
                {credit.role}
              </div>
              <div className="mt-1 font-display text-xl text-foreground">{credit.name}</div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{credit.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
