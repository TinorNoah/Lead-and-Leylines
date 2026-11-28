import { createHmac, timingSafeEqual } from "node:crypto";

import { isPackReleaseTag } from "./release";

const ACCEPTED_RELEASE_ACTIONS = new Set([
  "published",
  "prereleased",
  "released",
  "edited",
]);

export function verifyGitHubSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string,
): boolean {
  if (!secret || !signatureHeader) {
    return false;
  }
  const expected = `sha256=${createHmac("sha256", secret).update(rawBody).digest("hex")}`;
  const left = Buffer.from(expected);
  const right = Buffer.from(signatureHeader);
  if (left.length !== right.length) {
    return false;
  }
  return timingSafeEqual(left, right);
}

export function extractReleaseTag(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }
  const body = payload as {
    action?: string;
    release?: {
      tag_name?: string;
      draft?: boolean;
    };
  };
  if (!body.action || !ACCEPTED_RELEASE_ACTIONS.has(body.action)) {
    return null;
  }
  if (!body.release || body.release.draft) {
    return null;
  }
  const tag = body.release.tag_name?.trim() || "";
  return isPackReleaseTag(tag) ? tag : null;
}
