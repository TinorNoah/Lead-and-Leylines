import { FAQ_ITEMS, PACK_CREDITS } from "@/content/packStory";

export function FaqCreditsSection() {
  return (
    <section
      id="faq-credits"
      aria-labelledby="faq-heading"
      className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20"
    >
      <div>
        <h2 id="faq-heading" className="mode-display text-5xl text-foreground">
          Common questions
        </h2>
        <div className="mt-6 divide-y divide-rule border-y border-rule">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer text-lg font-medium text-foreground">{item.q}</summary>
              <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mode-display text-5xl text-foreground">Credits</h2>
        <ul className="mt-6 space-y-5">
          {PACK_CREDITS.map((credit) => (
            <li key={credit.name}>
              <a
                href={credit.link}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline underline-offset-4 hover:text-accent-text"
              >
                {credit.name}
              </a>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{credit.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
