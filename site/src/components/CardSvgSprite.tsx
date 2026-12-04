import { GEAR_SPRITE_DEFS } from "@/data/gear-sprite-paths";
import {
  RUNESTONE_CRYSTALS,
  RUNESTONE_TEMPLATES,
} from "@/data/runestone-templates";

/**
 * Shared hidden SVG sprite sheet mounted once in RootLayout.
 * Cards reference static carved Runestone grooves, crystal cuts, and Lead spur gears via `<use>`.
 */
export function CardSvgSprite() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* Lead precomputed spur gear paths */}
        {GEAR_SPRITE_DEFS.map((g) => (
          <symbol key={g.teeth} id={`ll-gear-z${g.teeth}`} viewBox="-40 -40 80 80">
            <path d={g.path} />
            <circle
              cx="0"
              cy="0"
              r={g.boreR}
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="1"
            />
          </symbol>
        ))}

        {/* Leylines Runestone static carved base groove templates (30 total) */}
        {RUNESTONE_TEMPLATES.map((tpl) => (
          <symbol key={tpl.id} id={`rs-base-${tpl.id}`} viewBox="0 0 260 132">
            <path
              d={tpl.haloRingD}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="2 4"
              opacity="0.32"
            />
            {[...tpl.leftGrooves, ...tpl.rightGrooves].map((g, idx) => (
              <path
                key={idx}
                d={g.d}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </symbol>
        ))}

        {/* Leylines 6 school faceted crystal cuts + mini list glyphs */}
        {Object.values(RUNESTONE_CRYSTALS).map((crystal) => {
          const slug = crystal.school.toLowerCase();
          return (
            <g key={slug}>
              <symbol id={`rs-crystal-${slug}`} viewBox="0 0 100 100">
                <polygon
                  points={crystal.outerPoints}
                  fill="currentColor"
                  fillOpacity="0.18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points={crystal.innerPoints}
                  fill="currentColor"
                  fillOpacity="0.12"
                  stroke="currentColor"
                  strokeOpacity="0.7"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                {crystal.facetLines.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.55"
                    strokeWidth="1.1"
                  />
                ))}
              </symbol>

              <symbol id={`rs-crystal-mini-${slug}`} viewBox="0 0 24 24">
                <polygon
                  points={crystal.miniPoints}
                  fill="currentColor"
                  fillOpacity="0.24"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </symbol>
            </g>
          );
        })}
      </defs>
    </svg>
  );
}
