import { ImageResponse } from "next/og";

const OG_SIZE = {
  width: 1200,
  height: 630,
};

const LEAD_NODES = [
  { x: 780, y: 180, color: "#ea6b2b", label: "CR" },
  { x: 960, y: 180, color: "#d6a642", label: "MI" },
  { x: 960, y: 315, color: "#4f9e87", label: "AE" },
  { x: 780, y: 315, color: "#d6a642", label: "TZ" },
  { x: 1080, y: 450, color: "#d6a642", label: "MK" },
  { x: 860, y: 450, color: "#4f9e87", label: "RS" },
];

const LEY_NODES = [
  { x: 810, y: 165, r: 22, color: "#4fdcc7" },
  { x: 985, y: 235, r: 20, color: "#a685ff" },
  { x: 745, y: 335, r: 18, color: "#e7c774" },
  { x: 910, y: 390, r: 24, color: "#a685ff" },
  { x: 1070, y: 455, r: 16, color: "#4fdcc7" },
  { x: 800, y: 495, r: 14, color: "#e7c774" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode") === "leyline" ? "leyline" : "lead";
  const isLey = mode === "leyline";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: isLey ? "#0c0b18" : "#111417",
          color: isLey ? "#eeeaf8" : "#e9edf0",
          position: "relative",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", inset: 0 }}
        >
          {isLey ? (
            <>
              <circle cx="910" cy="325" r="220" stroke="#2d2850" strokeWidth="1.5" fill="none" />
              <circle cx="910" cy="325" r="150" stroke="#4a427a" strokeWidth="1" strokeDasharray="6 6" fill="none" />
              <path d="M810 165 Q 920 150 985 235" stroke="#a685ff" strokeWidth="2.5" fill="none" opacity="0.65" />
              <path d="M810 165 Q 740 245 745 335" stroke="#4fdcc7" strokeWidth="2.5" fill="none" opacity="0.65" />
              <path d="M985 235 Q 960 325 910 390" stroke="#a685ff" strokeWidth="2.5" fill="none" opacity="0.7" />
              <path d="M745 335 Q 830 395 910 390" stroke="#e7c774" strokeWidth="2" fill="none" opacity="0.6" />
              <path d="M910 390 Q 995 435 1070 455" stroke="#4fdcc7" strokeWidth="2" fill="none" opacity="0.65" />
              <path d="M910 390 Q 845 450 800 495" stroke="#a685ff" strokeWidth="2" fill="none" opacity="0.6" />
              {LEY_NODES.map((n, i) => (
                <circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={n.color}
                  stroke="#0c0b18"
                  strokeWidth="5"
                />
              ))}
            </>
          ) : (
            <>
              <path
                d="M780 180 L960 180 L960 315 L780 315 L780 180 M960 315 L1080 315 L1080 450 M780 315 L860 315 L860 450 L1080 450"
                stroke="#46535e"
                strokeWidth="3"
                fill="none"
              />
              {LEAD_NODES.map((n, i) => (
                <rect
                  key={i}
                  x={n.x - 16}
                  y={n.y - 16}
                  width="32"
                  height="32"
                  fill={n.color}
                  stroke="#111417"
                  strokeWidth="4"
                />
              ))}
            </>
          )}
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            maxWidth: "630px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 20,
              letterSpacing: isLey ? "0.04em" : "0.14em",
              textTransform: isLey ? "none" : "uppercase",
              color: isLey ? "#4fdcc7" : "#ea6b2b",
            }}
          >
            <span>{isLey ? "Grimoire & Star Chart" : "SPEC-03 // FIELD SERVICE MANUAL"}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: 70,
                fontWeight: 700,
                lineHeight: 1.03,
                fontStyle: isLey ? "italic" : "normal",
                color: isLey ? "#eeeaf8" : "#f0c45d",
              }}
            >
              Lead &amp; Leylines
            </div>
            <div style={{ fontSize: 26, color: isLey ? "#a69ec4" : "#9aa8b2", lineHeight: 1.42 }}>
              {isLey
                ? "Traverse twenty fractured realms from Bastion Zero through the Astral Shatter to Dominion and the Starlight Frontier."
                : "623 NeoForge 1.21.1 mods forged into one 10-tier campaign: rotary gearwork, orbital rocketry, and tactical ordinance."}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "18px",
              fontSize: 21,
              color: isLey ? "#cbb5ff" : "#d6a642",
            }}
          >
            <span>NeoForge 1.21.1</span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span>20 Quest Chapters</span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span>{isLey ? "Arcane Codex" : "Brass Blueprint"}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    },
  );
}
