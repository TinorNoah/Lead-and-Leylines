/** The share picture for one side of the pack: /api/og?mode=lead or ?mode=leyline. */
export function GET(request: Request) {
  const mode = new URL(request.url).searchParams.get("mode") === "leyline" ? "leyline" : "lead";
  return new Response(null, { status: 307, headers: { Location: `/og/${mode}.jpg` } });
}
