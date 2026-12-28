import { put, list, get } from "@vercel/blob";

export const EVENTS = ["page_view", "tool_use", "result_copy", "result_download", "purchase_click", "extension_click"] as const;
export type EventName = (typeof EVENTS)[number];

export interface EventRecord {
  ts: string;
  /** Calendar day in Asia/Shanghai (UTC+8). */
  day: string;
  event: EventName;
  /** utm_source, else referring domain, else "direct". */
  source: string;
  /** First page path of this browser tab session. */
  landing: string;
  /** Page path where the event happened. */
  path: string;
  /** Tool slug when the event happened on a tool page. */
  tool: string | null;
  internal: boolean;
  /** "production" or "preview" (preview is always stored as internal). */
  env: string;
}

export function shanghaiDay(d: Date): string {
  return new Date(d.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

export async function writeEvent(rec: EventRecord): Promise<void> {
  const bucket = rec.internal ? "internal" : "prod";
  const rand = crypto.randomUUID().slice(0, 8);
  await put(`cf-events/${bucket}/${rec.day}/${Date.now()}-${rand}.json`, JSON.stringify(rec), {
    access: "private",
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

export async function readEvents(bucket: "prod" | "internal", days: string[]): Promise<EventRecord[]> {
  const out: EventRecord[] = [];
  for (const day of days) {
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: `cf-events/${bucket}/${day}/`, cursor, limit: 1000 });
      const blobs = page.blobs;
      for (let i = 0; i < blobs.length; i += 20) {
        const chunk = blobs.slice(i, i + 20);
        const recs = await Promise.all(
          chunk.map(async (b) => {
            try {
              const res = await get(b.pathname, { access: "private", useCache: false });
              if (!res || !res.stream) return null;
              return JSON.parse(await new Response(res.stream).text()) as EventRecord;
            } catch {
              return null;
            }
          }),
        );
        for (const r of recs) if (r) out.push(r);
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  }
  return out;
}
