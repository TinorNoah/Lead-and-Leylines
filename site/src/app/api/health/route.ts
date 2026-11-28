import { NextResponse } from "next/server";

import { getReleaseSnapshot } from "@/lib/source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const snapshot = await getReleaseSnapshot();
    return NextResponse.json({
      ok: true,
      mod_count: snapshot.mods.length,
      releaseTag: snapshot.releaseTag,
      source: snapshot.source,
      fetchedAt: snapshot.fetchedAt,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
