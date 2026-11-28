import { connection } from "next/server";
import { NextResponse } from "next/server";

import { getSerializedModsApiResponse } from "@/lib/catalog";

export const runtime = "nodejs";
export const revalidate = 600;

const CACHE_CONTROL = "public, max-age=300, s-maxage=600, stale-while-revalidate=86400";

export async function GET(request: Request) {
  await connection();
  try {
    const { json, etag } = await getSerializedModsApiResponse();
    const ifNoneMatch = request.headers.get("if-none-match")?.trim();
    if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === etag.replace(/^W\//, ""))) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: etag,
          "Cache-Control": CACHE_CONTROL,
        },
      });
    }

    return new NextResponse(json, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ETag: etag,
        "Cache-Control": CACHE_CONTROL,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "catalog unavailable" },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
