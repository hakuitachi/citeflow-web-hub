import { readEvents, shanghaiDay, EventRecord } from "@/lib/analytics-store";

export const dynamic = "force-dynamic";

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function tally(rows: EventRecord[], key: (r: EventRecord) => string | null) {
  const m: Record<string, number> = {};
  for (const r of rows) {
    const k = key(r);
    if (k === null) continue;
    m[k] = (m[k] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]));
}

function summarize(rows: EventRecord[]) {
  const byEvent = (e: string) => rows.filter((r) => r.event === e);
  const views = byEvent("page_view");
  return {
    page_views: views.length,
    sources: tally(views, (r) => r.source),
    landing_pages: tally(views, (r) => r.landing),
    tool_uses: byEvent("tool_use").length,
    tool_uses_by_tool: tally(byEvent("tool_use"), (r) => r.tool || r.path),
    result_copies: byEvent("result_copy").length,
    result_downloads: byEvent("result_download").length,
    purchase_clicks: byEvent("purchase_click").length,
    extension_clicks: byEvent("extension_click").length,
  };
}

export async function GET(req: Request) {
  const expected = process.env.ANALYTICS_READ_KEY;
  const url = new URL(req.url);
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "") || url.searchParams.get("key") || "";
  if (!expected || given !== expected) return reply({ ok: false, error: "unauthorized" }, 401);

  const n = Math.min(Math.max(parseInt(url.searchParams.get("days") || "7", 10) || 7, 1), 60);
  const includeInternal = url.searchParams.get("internal") === "1";
  const today = shanghaiDay(new Date());
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    days.push(shanghaiDay(new Date(Date.parse(today + "T00:00:00Z") - i * 86400 * 1000)));
  }
  try {
    const prod = await readEvents("prod", days);
    const internal = await readEvents("internal", days);
    const out: Record<string, unknown> = {
      ok: true,
      timezone: "Asia/Shanghai (days are UTC+8 calendar days)",
      days: days.map((day) => ({ day, ...summarize(prod.filter((r) => r.day === day)) })),
      total: summarize(prod),
      internal_total: summarize(internal),
      note: "Normal counts exclude internal tests (cf_internal=1, automated browsers, preview deployments). Internal counts are listed separately.",
    };
    if (includeInternal) {
      out.internal_days = days.map((day) => ({ day, ...summarize(internal.filter((r) => r.day === day)) }));
      out.internal_records = internal.sort((a, b) => a.ts.localeCompare(b.ts)).slice(-200);
    }
    return reply(out);
  } catch (e) {
    return reply({ ok: false, error: "read_failed", detail: String(e).slice(0, 200) }, 500);
  }
}
