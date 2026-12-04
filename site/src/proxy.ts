import { NextResponse, type NextRequest } from "next/server";

/** Enforce real HTTP 404 status on dev-only lab routes in production before streaming loading.tsx. */
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.rewrite(new URL("/__dev_only_404__", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/design-lab/:path*", "/motion-lab/:path*"],
};
