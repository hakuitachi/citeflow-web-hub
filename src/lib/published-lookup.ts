/**
 * Published-version lookup using free APIs that browsers can call directly:
 * Crossref, INSPIRE-HEP, and DataCite.
 * DBLP, OpenReview, and the arXiv export API do not allow browser CORS,
 * so they are not used.
 *
 * A candidate is accepted only when the title is nearly identical and the
 * first-author surname matches. An INSPIRE record is tied to the preprint
 * by arXiv id, and still has to pass the title and first-author checks
 * whenever those fields are known.
 */

export interface PublishedMatch {
  title: string;
  venue: string;
  year?: string;
  doi?: string;
  type?: string;
  volume?: string;
  pages?: string;
  authors: string[];
  source: "Crossref" | "INSPIRE";
}

export interface ArxivMetadata {
  title?: string;
  authors?: string;
  year?: string;
}

interface CrossrefItem {
  DOI?: string;
  title?: string[];
  type?: string;
  author?: { family?: string; given?: string; name?: string }[];
  issued?: { "date-parts"?: number[][] };
  published?: { "date-parts"?: number[][] };
  "container-title"?: string[];
  volume?: string;
  page?: string;
}

export function isArxivDoi(doi?: string): boolean {
  if (!doi) return false;
  return /^10\.48550\/arxiv\./i.test(doi.replace(/^https?:\/\/doi\.org\//i, "").trim());
}

export function publishedDoiOrUndefined(doi?: string): string | undefined {
  if (!doi) return undefined;
  const normalized = doi.replace(/^https?:\/\/doi\.org\//i, "").trim();
  if (!normalized || isArxivDoi(normalized)) return undefined;
  return normalized;
}

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[{}]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

export function titleJaccard(a: string, b: string): number {
  const tokA = new Set(tokens(a));
  const tokB = new Set(tokens(b));
  if (tokA.size === 0 || tokB.size === 0) return 0;
  let inter = 0;
  for (const t of tokA) if (tokB.has(t)) inter++;
  const union = tokA.size + tokB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function normalizeSurname(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z\-]/g, "");
}

export function firstAuthorSurname(authorField?: string): string {
  const first = (authorField || "").split(/\s+and\s+/i)[0]?.replace(/[{}]/g, "").trim() || "";
  if (!first) return "";
  if (first.includes(",")) return normalizeSurname(first.split(",")[0]);
  const parts = first.split(/\s+/).filter(Boolean);
  return normalizeSurname(parts[parts.length - 1] || "");
}

function surnameFromPerson(person: { family?: string; given?: string; name?: string } | string): string {
  if (typeof person === "string") return firstAuthorSurname(person);
  if (person.family) return normalizeSurname(person.family);
  if (person.name) return firstAuthorSurname(person.name);
  return "";
}

function isRepositoryVenue(name?: string, type?: string): boolean {
  if ((type || "").toLowerCase() === "posted-content") return true;
  return Boolean(
    name && /arxiv|biorxiv|medrxiv|ssrn|zenodo|research square|research archive|repository|citeseer|preprint/i.test(name)
  );
}

function itemYear(item: CrossrefItem): string | undefined {
  const parts = item.issued?.["date-parts"]?.[0] || item.published?.["date-parts"]?.[0];
  return parts?.[0] ? String(parts[0]) : undefined;
}

function itemAuthors(item: CrossrefItem): string[] {
  return (item.author || [])
    .map((a) => [a.given, a.family || a.name].filter(Boolean).join(" "))
    .filter(Boolean);
}

function firstAuthorMatches(
  candidateFirst: { family?: string; given?: string; name?: string } | string | undefined,
  surname: string
): boolean {
  if (!surname || !candidateFirst) return false;
  return surnameFromPerson(candidateFirst) === surname;
}

function placeholderTitle(title?: string): boolean {
  const clean = (title || "").replace(/[{}]/g, "").trim();
  return !clean || /^arxiv:/i.test(clean) || /^doi lookup:/i.test(clean) || clean === "(Untitled entry)";
}

export function selectCrossrefPublishedMatch(
  items: CrossrefItem[],
  title: string,
  authorField: string,
  preprintYear?: string
): PublishedMatch | null {
  const surname = firstAuthorSurname(authorField);
  if (placeholderTitle(title) || !surname) return null;
  const yearNum = preprintYear ? Number.parseInt(preprintYear, 10) : undefined;

  const matches: PublishedMatch[] = [];
  for (const item of items) {
    const candidateTitle = item.title?.[0] || "";
    const venue = item["container-title"]?.[0] || "";
    const doi = item.DOI || "";
    if (!candidateTitle || !venue) continue;
    if (isArxivDoi(doi)) continue;
    if (item.type === "posted-content" || item.type === "dataset") continue;
    if (isRepositoryVenue(venue, item.type)) continue;
    if (titleJaccard(title, candidateTitle) < 0.85) continue;
    if (!firstAuthorMatches(item.author?.[0], surname)) continue;
    const year = itemYear(item);
    if (yearNum && year && Number.parseInt(year, 10) < yearNum) continue;
    matches.push({
      title: candidateTitle,
      venue,
      year,
      doi: publishedDoiOrUndefined(doi),
      type: item.type,
      volume: item.volume,
      pages: item.page,
      authors: itemAuthors(item),
      source: "Crossref",
    });
  }
  matches.sort((a, b) => {
    const doiScore = Number(Boolean(b.doi)) - Number(Boolean(a.doi));
    if (doiScore !== 0) return doiScore;
    return titleJaccard(title, b.title) - titleJaccard(title, a.title);
  });
  return matches[0] || null;
}

async function fetchJson(
  url: string,
  fetchFn: typeof fetch,
  timeoutMs = 9000
): Promise<{ ok: boolean; status: number; data: any | null }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { ok: false, status: res.status, data: null };
    return { ok: true, status: res.status, data: await res.json() };
  } catch {
    return { ok: false, status: 0, data: null };
  } finally {
    clearTimeout(timer);
  }
}

export async function lookupCrossrefPublishedVersion(
  title: string,
  authorField: string,
  preprintYear?: string,
  fetchFn: typeof fetch = fetch
): Promise<PublishedMatch | null> {
  if (placeholderTitle(title)) return null;
  const surname = firstAuthorSurname(authorField);
  if (!surname) return null;
  const params = new URLSearchParams({
    "query.title": title.replace(/[{}]/g, ""),
    "query.author": surname,
    rows: "12",
  });
  const result = await fetchJson(`https://api.crossref.org/works?${params.toString()}`, fetchFn);
  if (!result.ok) return null;
  return selectCrossrefPublishedMatch(result.data?.message?.items || [], title, authorField, preprintYear);
}

export async function lookupDataCiteArxivMetadata(
  arxivId: string,
  fetchFn: typeof fetch = fetch
): Promise<ArxivMetadata | null> {
  const baseId = arxivId.replace(/v\d+$/i, "");
  if (!baseId) return null;
  const result = await fetchJson(
    `https://api.datacite.org/dois/${encodeURIComponent(`10.48550/arXiv.${baseId}`)}`,
    fetchFn
  );
  if (!result.ok) return null;
  const attrs = result.data?.data?.attributes;
  if (!attrs) return null;
  const title = attrs.titles?.[0]?.title ? String(attrs.titles[0].title) : undefined;
  const creators = Array.isArray(attrs.creators) ? attrs.creators : [];
  const authors = creators
    .map((c: any) => {
      if (c?.name) return String(c.name);
      return [c?.givenName, c?.familyName].filter(Boolean).join(" ");
    })
    .filter(Boolean)
    .join(" and ");
  const year = attrs.publicationYear ? String(attrs.publicationYear) : undefined;
  if (!title && !authors) return null;
  return { title, authors: authors || undefined, year };
}

function formatConferenceVenue(title: string, acronym?: string): string {
  const cleanTitle = title.replace(/\s+/g, " ").trim();
  const short = (acronym || "").replace(/\s+\d{4}$/, "").trim();
  if (short && !cleanTitle.toLowerCase().includes(short.toLowerCase())) {
    return `${cleanTitle} (${short})`;
  }
  return cleanTitle;
}

function inspireArxivIds(record: any): string[] {
  const eprints = Array.isArray(record?.arxiv_eprints) ? record.arxiv_eprints : [];
  return eprints.map((e: any) => String(e?.value || "").replace(/v\d+$/i, "")).filter(Boolean);
}

function inspireAuthors(record: any): string[] {
  return (Array.isArray(record?.authors) ? record.authors : [])
    .map((a: any) => String(a?.full_name || ""))
    .filter(Boolean);
}

async function inspireConference(
  ref: string,
  fetchFn: typeof fetch
): Promise<{ venue: string; year?: string } | null> {
  if (!/^https:\/\/inspirehep\.net\/api\/conferences\/\d+$/.test(ref)) return null;
  const result = await fetchJson(ref, fetchFn);
  if (!result.ok) return null;
  const meta = result.data?.metadata || result.data;
  const title = meta?.titles?.[0]?.title ? String(meta.titles[0].title) : "";
  if (!title || isRepositoryVenue(title)) return null;
  const acronym = Array.isArray(meta?.acronyms) ? String(meta.acronyms[0] || "") : "";
  const year = meta?.opening_date ? String(meta.opening_date).slice(0, 4) : undefined;
  return { venue: formatConferenceVenue(title, acronym), year };
}

async function crossrefByDoi(doi: string, fetchFn: typeof fetch): Promise<CrossrefItem | null> {
  const result = await fetchJson(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, fetchFn);
  if (!result.ok) return null;
  return result.data?.message || null;
}

export async function lookupInspirePublishedVersion(
  arxivId: string,
  title: string,
  authorField: string,
  preprintYear?: string,
  fetchFn: typeof fetch = fetch
): Promise<PublishedMatch | null> {
  const baseId = arxivId.replace(/v\d+$/i, "");
  if (!baseId) return null;
  const params = new URLSearchParams({
    q: `arxiv:${baseId}`,
    size: "3",
    fields: "titles,authors,dois,publication_info,arxiv_eprints,document_type",
  });
  const result = await fetchJson(`https://inspirehep.net/api/literature?${params.toString()}`, fetchFn);
  if (!result.ok) return null;
  const hits = result.data?.hits?.hits || [];
  const surname = firstAuthorSurname(authorField);
  const yearNum = preprintYear ? Number.parseInt(preprintYear, 10) : undefined;

  for (const hit of hits) {
    const record = hit?.metadata || {};
    if (!inspireArxivIds(record).includes(baseId)) continue;
    const candidateTitle = record.titles?.[0]?.title ? String(record.titles[0].title) : "";
    const authors = inspireAuthors(record);
    if (!placeholderTitle(title)) {
      if (!candidateTitle || titleJaccard(title, candidateTitle) < 0.85) continue;
    }
    if (placeholderTitle(title) || !surname) continue;
    if (!firstAuthorMatches(authors[0], surname)) continue;

    const dois: string[] = (Array.isArray(record.dois) ? record.dois : [])
      .map((d: any) => publishedDoiOrUndefined(String(d?.value || "")))
      .filter(Boolean) as string[];
    const publishedDoi = dois[0];

    let venue = "";
    let year: string | undefined;
    let type: string | undefined;
    let volume: string | undefined;
    let pages: string | undefined;

    const pubs = Array.isArray(record.publication_info) ? record.publication_info : [];
    for (const pub of pubs) {
      const ref = pub?.conference_record?.$ref;
      if (!ref) continue;
      const conf = await inspireConference(String(ref), fetchFn);
      if (!conf) continue;
      venue = conf.venue;
      year = conf.year || (pub.year ? String(pub.year) : undefined);
      type = "proceedings-article";
      break;
    }

    if (publishedDoi) {
      const cr = await crossrefByDoi(publishedDoi, fetchFn);
      const container = cr?.["container-title"]?.[0] || "";
      if (cr && container && !isRepositoryVenue(container, cr.type) && cr.type !== "posted-content") {
        if (!venue) venue = container;
        const crYear = itemYear(cr);
        if (crYear) year = crYear;
        type = cr.type || type;
        volume = cr.volume;
        pages = cr.page;
      }
    }

    if (!venue) continue;
    if (yearNum && year && Number.parseInt(year, 10) < yearNum) continue;
    return {
      title: candidateTitle || title,
      venue,
      year,
      doi: publishedDoi,
      type,
      volume,
      pages,
      authors,
      source: "INSPIRE",
    };
  }
  return null;
}

export async function lookupPublishedVersion(
  input: {
    arxivId?: string;
    title?: string;
    authors?: string;
    year?: string;
  },
  fetchFn: typeof fetch = fetch
): Promise<PublishedMatch | null> {
  let title = input.title || "";
  let authors = input.authors || "";
  let year = input.year;

  if (input.arxivId && (placeholderTitle(title) || !firstAuthorSurname(authors))) {
    const meta = await lookupDataCiteArxivMetadata(input.arxivId, fetchFn);
    if (meta?.title && placeholderTitle(title)) title = meta.title;
    if (meta?.authors && !firstAuthorSurname(authors)) authors = meta.authors;
    if (!year && meta?.year) year = meta.year;
  }

  const crossref = await lookupCrossrefPublishedVersion(title, authors, year, fetchFn);
  let inspire: PublishedMatch | null = null;
  if (input.arxivId) {
    inspire = await lookupInspirePublishedVersion(input.arxivId, title, authors, year, fetchFn);
  }

  if (crossref && inspire) {
    if (!crossref.doi && inspire.doi) crossref.doi = inspire.doi;
    if (!crossref.year && inspire.year) crossref.year = inspire.year;
    return crossref;
  }
  return crossref || inspire;
}
