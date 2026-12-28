import { EVENTS, EventName, EventRecord, shanghaiDay, writeEvent } from "@/lib/analytics-store";

export const dynamic = "force-dynamic";

const ALLOWED_HOSTS = new Set(["citeflow-web-hub.vercel.app"]);

function clean(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().replace(/[^\w\-./:+ ]/g, "").slice(0, max);
  return s ? s : null;
}

function cleanPath(v: unknown): string | null {
  const s = clean(v, 160);
  if (!s || !s.startsWith("/")) return null;
  return s.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
}

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function GET() {
  return reply({ ok: true, service: "citeflow-events", events: EVENTS });
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== url.host) return reply({ ok: false, error: "bad_origin" }, 403);
    } catch {
      return reply({ ok: false, error: "bad_origin" }, 403);
    }
  }
  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 2000) return reply({ ok: false, error: "too_large" }, 413);
    body = JSON.parse(text);
  } catch {
    return reply({ ok: false, error: "invalid_json" }, 400);
  }
  const event = clean(body?.event, 30) as EventName | null;
  if (!event || !(EVENTS as readonly string[]).includes(event)) return reply({ ok: false, error: "unknown_event" }, 400);
  const path = cleanPath(body?.path);
  if (!path) return reply({ ok: false, error: "bad_path" }, 400);

  const vercelEnv = process.env.VERCEL_ENV || "development";
  const isProdHost = ALLOWED_HOSTS.has(url.host);
  const internal = body?.internal === true || vercelEnv !== "production" || !isProdHost;
  const now = new Date();
  // Matches English /tools/<slug> and Chinese /zh/tools/<slug>; path keeps the /zh prefix so languages stay distinguishable.
  const toolMatch = path.match(/^\/(?:zh\/)?tools\/([a-z0-9-]+)/);
  const rec: EventRecord = {
    ts: now.toISOString(),
    day: shanghaiDay(now),
    event,
    source: clean(body?.source, 80) || "direct",
    landing: cleanPath(body?.landing) || path,
    path,
    tool: toolMatch ? toolMatch[1] : null,
    internal,
    env: vercelEnv,
  };
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN) await writeEvent(rec);
    else return reply({ ok: false, error: "storage_unconfigured" }, 503);
  } catch {
    return reply({ ok: false, error: "storage_error" }, 500);
  }
  return reply({ ok: true, event, internal });
}
