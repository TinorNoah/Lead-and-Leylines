import { GEAR_SPRITE_DEFS } from "@/data/gear-sprite-paths";
import {
  RUNESTONE_CRYSTALS,
  RUNESTONE_TEMPLATES,
} from "@/data/runestone-templates";

/**
 * Shared hidden SVG sprite sheet mounted once in RootLayout.
 * Cards reference static carved Runestone v2 grooves, crystal cuts, glass phials, and Lead spur gears via `<use>`.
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

        {/* Leylines Runestone v2 carved inset groove templates (24 total: 6 schools x 4 variants) */}
        {RUNESTONE_TEMPLATES.map((tpl) => {
          const allGroovesD = [
            tpl.staticDecorD,
            ...tpl.flowGrooves.map((g) => g.d),
          ]
            .filter(Boolean)
            .join(" ");
          const portRecessD = [...tpl.inPorts, ...tpl.outPorts]
            .map((p) => `M ${p.x} ${p.y - 3.5} L ${p.x + 3.5} ${p.y} L ${p.x} ${p.y + 3.5} L ${p.x - 3.5} ${p.y} Z`)
            .join(" ");

          return (
            <symbol key={tpl.id} id={`rs-base-${tpl.id}`} viewBox="0 0 260 156">
              {/* 1. Inner stone shadow edge */}
              <path
                d={allGroovesD}
                transform="translate(-0.6, -0.7)"
                fill="none"
                stroke="var(--slab-groove-shadow)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 2. 1px bevelled catchlight edge */}
              <path
                d={allGroovesD}
                transform="translate(0.8, 0.9)"
                fill="none"
                stroke="var(--slab-groove-highlight)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 3. Carved dark core channel */}
              <path
                d={allGroovesD}
                fill="none"
                stroke="var(--slab-groove-core)"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 4. Faint obsidian resting luminescence (zero in light moonstone) */}
              <path
                d={allGroovesD}
                fill="none"
                stroke="currentColor"
                strokeOpacity="var(--slab-groove-rest-opacity, 0.1)"
                strokeWidth="1.0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Perimeter socket recesses */}
              <path d={portRecessD} fill="var(--slab-groove-core)" opacity="0.65" />
            </symbol>
          );
        })}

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
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <polygon points={crystal.crownPoints} fill="#ffffff" fillOpacity="0.15" />
                <polygon points={crystal.pavilionPoints} fill="#000000" fillOpacity="0.2" />
                <polygon
                  points={crystal.innerPoints}
                  fill="currentColor"
                  fillOpacity="0.14"
                  stroke="currentColor"
                  strokeOpacity="0.8"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                {crystal.facetLines.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.6"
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

        {/* Shared glass mana vial shell (meniscus liquid sits inside per card) */}
        <symbol id="rs-vial-glass" viewBox="0 0 12 22">
          <path
            d="M 3.8 1.5 H 8.2 M 4.6 1.5 V 5.8 Q 1.6 7.8 1.6 12 V 17.8 Q 1.6 20.6 6 20.6 Q 10.4 20.6 10.4 17.8 V 12 Q 10.4 7.8 7.4 5.8 V 1.5"
            fill="none"
            stroke="var(--rule-strong)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 3.3 9.2 V 17.4"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.48"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
        </symbol>
      </defs>
    </svg>
  );
}
