import { lookupDataCiteArxivMetadata, lookupPublishedVersion, publishedDoiOrUndefined } from "./published-lookup";
export type UpgradeStatus = "upgraded" | "preprint" | "not-found";

export interface ParsedArxivInput {
  id: string;
  arxivId: string;
  baseArxivId: string;
  originalCiteKey?: string;
  originalTitle?: string;
  originalAuthors?: string;
  originalYear?: string;
  rawInput: string;
}

export interface ArxivUpgradeResult {
  id: string;
  arxivId: string;
  baseArxivId: string;
  citeKey: string;
  status: UpgradeStatus;
  source: "OpenAlex" | "Crossref" | "Crossref + OpenAlex" | "INSPIRE" | "INSPIRE + OpenAlex" | "arXiv";
  title: string;
  authors: string;
  preprintYear: string;
  publishedVenue?: string;
  publishedYear?: string;
  publishedDoi?: string;
  publishedPages?: string;
  publishedVolume?: string;
  entryType: "inproceedings" | "article" | "misc";
  upgradedBibtex: string;
  note: string;
}

export const SAMPLE_ARXIV_IDS = `1706.03762
https://arxiv.org/abs/1512.03385
arXiv:2106.09685v2
https://arxiv.org/pdf/2006.11239.pdf`;

export const SAMPLE_ARXIV_BIBTEX = `@misc{vaswani2017attention,
  author = {Vaswani, Ashish and Shazeer, Noam and Parmar, Niki and Uszkoreit, Jakob},
  title = {Attention Is All You Need},
  year = {2017},
  eprint = {1706.03762},
  archivePrefix = {arXiv}
}

@misc{he2015resnet,
  author = {He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},
  title = {Deep Residual Learning for Image Recognition},
  year = {2015},
  eprint = {1512.03385},
  archivePrefix = {arXiv}
}

@misc{hu2021lora,
  author = {Hu, Edward J. and Shen, Yelong and Wallis, Phillip and Allen-Zhu, Zeyuan},
  title = {LoRA: Low-Rank Adaptation of Large Language Models},
  year = {2021},
  eprint = {2106.09685},
  archivePrefix = {arXiv}
}

@misc{ho2020ddpm,
  author = {Ho, Jonathan and Jain, Ajay and Abbeel, Pieter},
  title = {Denoising Diffusion Probabilistic Models},
  year = {2020},
  eprint = {2006.11239},
  archivePrefix = {arXiv}
}`;

const ACRONYM_PATTERN =
  /\b(IEEE|ACM|LLM|LLMs|LoRA|GPT|BERT|LSTM|CNN|GAN|VAE|NLP|CVPR|ICCV|ECCV|NeurIPS|ICML|ICLR|AAAI|LaTeX|BibTeX|DDPM|RGB|MRI|GPU|CPU|API|3D|2D|arXiv)\b/g;

function protectAcronyms(title: string): string {
  return title.trim().replace(ACRONYM_PATTERN, (match, _p1, offset, full) => {
    const prev = offset > 0 ? full[offset - 1] : "";
    const next = offset + match.length < full.length ? full[offset + match.length] : "";
    if (prev === "{" && next === "}") return match;
    return `{${match}}`;
  });
}

function extractArxivIdFromText(text: string): string | null {
  const m = text.match(
    /(?:arXiv:|arxiv\.org\/(?:abs|pdf)\/|10\.48550\/arXiv\.)?(\d{4}\.\d{4,5}(?:v\d+)?)/i
  );
  return m ? m[1] : null;
}

function stripVersion(arxivId: string): string {
  return arxivId.replace(/v\d+$/i, "");
}

function cleanBibVal(val: string): string {
  let v = val.trim();
  if ((v.startsWith("{") && v.endsWith("}")) || (v.startsWith('"') && v.endsWith('"'))) {
    v = v.slice(1, -1);
  }
  return v.replace(/\s+/g, " ").trim();
}

export function parseArxivBatchInput(input: string): ParsedArxivInput[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  if (trimmed.includes("@")) {
    const results: ParsedArxivInput[] = [];
    const headerRe = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
    let match: RegExpExecArray | null;
    while ((match = headerRe.exec(trimmed)) !== null) {
      const citeKey = match[2].trim();
      const startIdx = match.index;
      let depth = 0;
      let i = trimmed.indexOf("{", startIdx);
      for (; i < trimmed.length; i++) {
        if (trimmed[i] === "{") depth++;
        else if (trimmed[i] === "}") {
          depth--;
          if (depth === 0) break;
        }
      }
      const raw = trimmed.slice(startIdx, i + 1);
      const body = trimmed.slice(match.index + match[0].length, i);
      const fields: Record<string, string> = {};
      const fieldRe = /([a-zA-Z0-9_-]+)\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\}|"[^"]*"|[^,\n]+)/g;
      let fm: RegExpExecArray | null;
      while ((fm = fieldRe.exec(body)) !== null) {
        fields[fm[1].toLowerCase()] = cleanBibVal(fm[2]);
      }

      const arxivId =
        extractArxivIdFromText(fields.eprint || "") ||
        extractArxivIdFromText(fields.url || "") ||
        extractArxivIdFromText(fields.doi || "") ||
        extractArxivIdFromText(fields.journal || "") ||
        extractArxivIdFromText(raw);

      if (arxivId) {
        results.push({
          id: `entry-${results.length + 1}-${arxivId}`,
          arxivId,
          baseArxivId: stripVersion(arxivId),
          originalCiteKey: citeKey,
          originalTitle: fields.title,
          originalAuthors: fields.author,
          originalYear: fields.year,
          rawInput: raw,
        });
      }
      headerRe.lastIndex = i + 1;
    }
    return results;
  }

  // Plain lines of arXiv IDs or URLs
  const seen = new Set<string>();
  const items: ParsedArxivInput[] = [];
  for (const rawLine of trimmed.split(/[\r\n,;]+/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const arxivId = extractArxivIdFromText(line);
    if (!arxivId) continue;
    const base = stripVersion(arxivId);
    if (seen.has(base)) continue;
    seen.add(base);
    items.push({
      id: `id-${items.length + 1}-${base}`,
      arxivId,
      baseArxivId: base,
      rawInput: line,
    });
  }
  return items;
}


function isRepositorySource(name?: string, type?: string): boolean {
  if ((type || "").toLowerCase() === "repository") return true;
  return Boolean(
    name &&
      /arxiv|biorxiv|medrxiv|ssrn|zenodo|research square|research archive|repository|citeseer|preprint/i.test(name)
  );
}

function crossrefAuthorsMatch(item: CrossrefItem, authors: string): boolean {
  const first = authors.split(/\s+and\s+/i)[0]?.trim() || "";
  if (!first) return false;
  const surname = (first.includes(",") ? first.split(",")[0] : first.split(/\s+/).pop() || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  if (!surname) return false;
  const list = item.author || [];
  if (list.length === 0) return false;
  const candidateAuthor = list[0];
  const candidate = `${candidateAuthor?.family || ""}`.toLowerCase().replace(/[^a-z]/g, "");
  if (candidate) return candidate === surname;
  return false;
}

function normalizeVenueName(raw: string): string {
  const lower = raw.trim().toLowerCase();
  if (lower === "neural information processing systems") {
    return "Advances in Neural Information Processing Systems (NeurIPS)";
  }
  if (lower === "international conference on learning representations") {
    return "International Conference on Learning Representations (ICLR)";
  }
  if (lower === "international conference on machine learning") {
    return "Proceedings of the International Conference on Machine Learning (ICML)";
  }
  return raw.trim();
}

function isConferenceVenue(venue: string, type?: string): boolean {
  if (type === "proceedings-article" || type === "conference-paper" || type === "conference") {
    return true;
  }
  return /(proceedings|conference|symposium|workshop|neurips|nips|iclr|icml|cvpr|iccv|eccv|aaai|acl|emnlp|naacl|kdd|sigir|www|ijcai)/i.test(
    venue
  );
}

function titleSimilarity(a: string, b: string): number {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[{}\\.,:;?!()\[\]"'-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2);
  const setA = new Set(norm(a));
  const setB = new Set(norm(b));
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / Math.max(setA.size, setB.size);
}

function buildCiteKey(authors: string, year: string, title: string, fallbackId: string): string {
  const firstAuthor = authors.split(/\s+and\s+/i)[0]?.trim() || "";
  let surname = "";
  if (firstAuthor.includes(",")) {
    surname = firstAuthor.split(",")[0].trim();
  } else {
    const parts = firstAuthor.split(/\s+/);
    surname = parts[parts.length - 1] || "";
  }
  surname = surname.toLowerCase().replace(/[^a-z]/g, "");
  const firstWord =
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .find((w) => w.length > 3 && !["with", "from", "that", "this", "using", "towards", "toward", "deep"].includes(w)) ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .find((w) => w.length > 2) ||
    "paper";
  if (!surname) return `arxiv_${fallbackId.replace(".", "_")}`;
  return `${surname}${year || ""}${firstWord}`;
}

function formatBibTeX(params: {
  entryType: "inproceedings" | "article" | "misc";
  citeKey: string;
  authors: string;
  title: string;
  venue?: string;
  year: string;
  volume?: string;
  pages?: string;
  doi?: string;
  arxivId?: string;
}): string {
  const fields: [string, string][] = [];
  if (params.authors) fields.push(["author", params.authors]);
  fields.push(["title", protectAcronyms(params.title)]);
  if (params.entryType === "inproceedings" && params.venue) {
    fields.push(["booktitle", params.venue]);
  } else if (params.entryType === "article" && params.venue) {
    fields.push(["journal", params.venue]);
  }
  if (params.year) fields.push(["year", params.year]);
  if (params.volume) fields.push(["volume", params.volume]);
  if (params.pages) fields.push(["pages", params.pages.replace(/-/g, "--").replace(/----/g, "--")]);
  if (params.doi) fields.push(["doi", params.doi]);
  if (params.entryType === "misc" && params.arxivId) {
    fields.push(["eprint", params.arxivId]);
    fields.push(["archivePrefix", "arXiv"]);
  }
  const lines = fields.map(([k, v]) => `  ${k} = {${v}}`).join(",\n");
  return `@${params.entryType}{${params.citeKey},\n${lines}\n}`;
}

interface OpenAlexLocation {
  is_published?: boolean;
  version?: string;
  source?: { display_name?: string; type?: string };
}

interface OpenAlexWork {
  title?: string;
  publication_year?: number;
  type?: string;
  doi?: string;
  biblio?: { volume?: string; first_page?: string; last_page?: string };
  primary_location?: OpenAlexLocation;
  locations?: OpenAlexLocation[];
  authorships?: { author?: { display_name?: string } }[];
}

interface CrossrefItem {
  DOI?: string;
  type?: string;
  title?: string[];
  "container-title"?: string[];
  issued?: { "date-parts"?: number[][] };
  volume?: string;
  page?: string;
  author?: { given?: string; family?: string }[];
}

interface SemanticScholarPaper {
  title?: string;
  year?: number;
  venue?: string;
  publicationVenue?: { name?: string; type?: string };
  externalIds?: { DOI?: string; ArXiv?: string };
  authors?: { name?: string }[];
  journal?: { name?: string; volume?: string; pages?: string };
}

export async function upgradeSingleArxiv(item: ParsedArxivInput): Promise<ArxivUpgradeResult> {
  const baseId = item.baseArxivId;
  let title = item.originalTitle || `arXiv:${baseId}`;
  let authors = item.originalAuthors || "";
  let preprintYear = item.originalYear || `20${baseId.slice(0, 2)}`;
  let publishedVenue: string | undefined;
  let publishedYear: string | undefined;
  let publishedDoi: string | undefined;
  let publishedPages: string | undefined;
  let publishedVolume: string | undefined;
  let publishedType: string | undefined;
  let usedOpenAlex = false;
  let usedCrossref = false;
  let publishedSource: "Crossref" | "INSPIRE" | undefined;

  // Stage 1: OpenAlex direct lookup by arXiv DOI
  try {
    const oaRes = await fetch(
      `https://api.openalex.org/works/https://doi.org/10.48550/arXiv.${encodeURIComponent(baseId)}`,
      { headers: { Accept: "application/json" } }
    );
    if (oaRes.ok) {
      usedOpenAlex = true;
      const w = (await oaRes.json()) as OpenAlexWork;
      if (w.title) title = w.title;
      if (w.publication_year) preprintYear = String(w.publication_year);
      if (w.authorships && w.authorships.length > 0) {
        authors = w.authorships
          .map((a) => a.author?.display_name)
          .filter(Boolean)
          .join(" and ");
      }
      const allLocs = [w.primary_location, ...(w.locations || [])].filter(
        Boolean
      ) as OpenAlexLocation[];
      const pubLoc = allLocs.find(
        (l) =>
          l.is_published &&
          l.source?.display_name &&
          !isRepositorySource(l.source.display_name, l.source.type) &&
          (!l.source.type || /journal|conference/i.test(l.source.type))
      );
      if (pubLoc?.source?.display_name) {
        publishedVenue = normalizeVenueName(pubLoc.source.display_name);
        publishedYear = w.publication_year ? String(w.publication_year) : preprintYear;
        publishedType = pubLoc.source.type || w.type;
        if (w.doi && !/10\.48550\/arxiv/i.test(w.doi)) {
          publishedDoi = w.doi.replace(/^https?:\/\/doi\.org\//i, "");
        }
        if (w.biblio?.volume) publishedVolume = w.biblio.volume;
        if (w.biblio?.first_page) {
          publishedPages = w.biblio.last_page
            ? `${w.biblio.first_page}--${w.biblio.last_page}`
            : w.biblio.first_page;
        }
      }
    }
  } catch {
    // Ignore transient network errors and continue to Crossref
  }

  // Stage 2: Crossref title + first-author lookup.
  // Also runs when OpenAlex is unavailable (including HTTP 429) if the title and author are known.
  if (title && !title.startsWith("arXiv:")) {
    try {
      const firstAuthor = authors.split(/\s+and\s+/i)[0] || "";
      const query = encodeURIComponent(`${title} ${firstAuthor}`.trim());
      const crRes = await fetch(
        `https://api.crossref.org/works?query.bibliographic=${query}&rows=5`,
        { headers: { Accept: "application/json" } }
      );
      if (crRes.ok) {
        const crData = (await crRes.json()) as { message?: { items?: CrossrefItem[] } };
        const items = crData.message?.items || [];
        const match = items.find((it) => {
          const itTitle = it.title?.[0] || "";
          const doi = it.DOI || "";
          const container = it["container-title"]?.[0] || "";
          if (!itTitle || !container) return false;
          if (doi.toLowerCase().startsWith("10.48550/")) return false;
          if (it.type === "posted-content") return false;
          if (/arxiv|biorxiv|medrxiv|ssrn|research square|research archive|repository/i.test(container)) return false;
          if (titleSimilarity(title, itTitle) < 0.85) return false;
          return crossrefAuthorsMatch(it, authors);
        });

        if (match) {
          usedCrossref = true;
          publishedVenue = normalizeVenueName(match["container-title"]?.[0] || "");
          publishedDoi = match.DOI;
          publishedType = match.type;
          const crYear = match.issued?.["date-parts"]?.[0]?.[0];
          if (crYear) publishedYear = String(crYear);
          if (match.volume) publishedVolume = match.volume;
          if (match.page) publishedPages = match.page;
          if (!authors && match.author && match.author.length > 0) {
            authors = match.author
              .map((a) => [a.given, a.family].filter(Boolean).join(" "))
              .join(" and ");
          }
        }
      }
    } catch {
      // Continue gracefully
    }
  }

  if (!publishedVenue || !publishedDoiOrUndefined(publishedDoi)) {
    if (title.startsWith("arXiv:") || !authors) {
      const meta = await lookupDataCiteArxivMetadata(baseId);
      if (meta?.title && title.startsWith("arXiv:")) title = meta.title;
      if (meta?.authors && !authors) authors = meta.authors;
      if (meta?.year && !item.originalYear) preprintYear = meta.year;
    }
    const match = await lookupPublishedVersion({
      arxivId: baseId,
      title,
      authors,
      year: item.originalYear || preprintYear,
    });
    if (match) {
      usedCrossref = true;
      publishedSource = match.source;
      if (!publishedVenue) {
        publishedVenue = normalizeVenueName(match.venue);
        publishedType = match.type;
        if (match.year) publishedYear = match.year;
        if (match.volume) publishedVolume = match.volume;
        if (match.pages) publishedPages = match.pages;
      }
      if (match.doi) publishedDoi = match.doi;
    }
  }
  publishedDoi = publishedDoiOrUndefined(publishedDoi);

  const citeKey =
    item.originalCiteKey ||
    buildCiteKey(authors, publishedYear || preprintYear, title, baseId);

  if (publishedVenue) {
    const entryType: "inproceedings" | "article" = isConferenceVenue(publishedVenue, publishedType)
      ? "inproceedings"
      : "article";
    const source: ArxivUpgradeResult["source"] =
      publishedSource && usedOpenAlex
        ? `${publishedSource} + OpenAlex`
        : publishedSource
          ? publishedSource
          : usedCrossref && usedOpenAlex
            ? "Crossref + OpenAlex"
            : usedCrossref
              ? "Crossref"
              : "OpenAlex";

    const upgradedBibtex = formatBibTeX({
      entryType,
      citeKey,
      authors,
      title,
      venue: publishedVenue,
      year: publishedYear || preprintYear,
      volume: publishedVolume,
      pages: publishedPages,
      doi: publishedDoi,
    });

    return {
      id: item.id,
      arxivId: item.arxivId,
      baseArxivId: baseId,
      citeKey,
      status: "upgraded",
      source,
      title,
      authors,
      preprintYear,
      publishedVenue,
      publishedYear: publishedYear || preprintYear,
      publishedDoi,
      publishedPages,
      publishedVolume,
      entryType,
      upgradedBibtex,
      note: `Matched peer-reviewed publication in ${publishedVenue} (${publishedYear || preprintYear}).`,
    };
  }

  if (usedOpenAlex || !title.startsWith("arXiv:")) {
    const fallbackBib = formatBibTeX({
      entryType: "misc",
      citeKey,
      authors,
      title,
      year: preprintYear,
      arxivId: baseId,
    });
    return {
      id: item.id,
      arxivId: item.arxivId,
      baseArxivId: baseId,
      citeKey,
      status: "preprint",
      source: usedOpenAlex ? "OpenAlex" : "arXiv",
      title,
      authors,
      preprintYear,
      entryType: "misc",
      upgradedBibtex: fallbackBib,
      note: "No peer-reviewed journal or conference record found yet in OpenAlex or Crossref. Kept clean arXiv @misc entry.",
    };
  }

  return {
    id: item.id,
    arxivId: item.arxivId,
    baseArxivId: baseId,
    citeKey,
    status: "not-found",
    source: "arXiv",
    title,
    authors,
    preprintYear,
    entryType: "misc",
    upgradedBibtex: formatBibTeX({
      entryType: "misc",
      citeKey,
      authors,
      title,
      year: preprintYear,
      arxivId: baseId,
    }),
    note: "Could not retrieve metadata for this arXiv ID. Verify the ID format (e.g., 2106.09685).",
  };
}
