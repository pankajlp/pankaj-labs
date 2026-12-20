import { getStudies } from "../lib/research";
import { articles } from "../lib/insights";

// "Surprise me": sends the visitor to a random finished recheck or essay.
// Reading request.url keeps this handler dynamic, so each visit is a new pick.
export async function GET(request: Request) {
  const pool = [
    ...getStudies().filter((s) => s.outcome !== "in-progress").map((s) => `/research/${s.slug}`),
    ...articles.map((a) => a.href),
  ];
  const from = new URL(request.url).searchParams.get("from");
  const choices = pool.filter((p) => p !== from);
  const pick = choices[Math.floor(Math.random() * choices.length)];
  return new Response(null, { status: 307, headers: { Location: new URL(pick, request.url).toString(), "Cache-Control": "no-store" } });
}
