import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

import { reportAssetAvailability } from "./scripts/check-assets";

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) {
    reportAssetAvailability();
  }

  return {
    output: "standalone",
    poweredByHeader: false,
    headers: async () => [{ source: "/icons/:file", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] }],
    images: {
      formats: ["image/avif", "image/webp"],
      remotePatterns: [
        { protocol: "https", hostname: "media.forgecdn.net" },
        { protocol: "https", hostname: "cdn.modrinth.com" },
      ],
    },
  };
}
