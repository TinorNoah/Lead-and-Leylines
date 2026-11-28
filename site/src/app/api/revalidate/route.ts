import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getReleaseSnapshot } from "@/lib/catalog";
import { siteConfig } from "@/lib/env";
import { extractReleaseTag, verifyGitHubSignature } from "@/lib/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const { revalidateSecret } = siteConfig();
  if (!revalidateSecret) {
    return NextResponse.json({ error: "revalidate disabled" }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-hub-signature-256");
  if (!verifyGitHubSignature(rawBody, signature, revalidateSecret)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  const event = request.headers.get("x-github-event") || "";
  if (event === "ping") {
    return NextResponse.json({ ok: true, event: "ping" });
  }
  if (event !== "release") {
    return NextResponse.json({ ok: true, ignored: event }, { status: 202 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const tag = extractReleaseTag(payload);
  if (!tag) {
    return NextResponse.json({ ok: true, ignored: "release action or tag" }, { status: 202 });
  }

  const snapshot = await getReleaseSnapshot({ force: true, expectedTag: tag });
  revalidatePath("/");
  revalidatePath("/api/mods");

  return NextResponse.json({
    ok: true,
    releaseTag: snapshot.releaseTag,
    source: snapshot.source,
    mod_count: snapshot.mods.length,
    revalidated: ["/", "/api/mods"],
  });
}
