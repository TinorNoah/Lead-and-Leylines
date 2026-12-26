import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "The two-sided block island from the Lead and Leylines homepage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default async function OpenGraphImage() {
  const picture = await readFile(path.join(process.cwd(), "public/og/lead.jpg"));
  return new Response(new Uint8Array(picture), { headers: { "Content-Type": contentType } });
}
