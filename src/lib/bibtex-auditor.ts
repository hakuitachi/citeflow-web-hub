import { isArxivDoi, lookupPublishedVersion, publishedDoiOrUndefined } from "./published-lookup";
export type AuditStatus =
  | "verified"
  | "retracted"
  | "hallucinated"
  | "arxiv-upgraded"
  | "formatting";

export interface ParsedBibEntry {
  raw: string;
  entryType: string;
  citeKey: string;
  fields: Record<string, string>;
}

export interface AuditIssue {
  code: string;
  severity: "error" | "warning" | "info";
  message: string;
}

export interface AuditResult {
  id: string;
  citeKey: string;
  entryType: string;
  inputTitle: string;
  inputDoi?: string;
  inputArxiv?: string;
  inputYear?: string;
  status: AuditStatus;
  issues: AuditIssue[];
  canonicalTitle?: string;
  canonicalDoi?: string;
  canonicalVenue?: string;
  canonicalYear?: string;
  canonicalAuthors?: string;
  retractionNote?: string;
  cleanedBibtex: string;
  source?: "Crossref" | "OpenAlex" | "Crossref + OpenAlex" | "Local Parser";
}

export const DEMO_BIBTEX = `@article{wakefield1998ileal,
  author = {Wakefield, A. J. and Murch, S. H. and Anthony, A.},
  title = {Ileal-lymphoid-nodular hyperplasia, non-specific colitis, and pervasive developmental disorder in children},
  journal = {The Lancet},
  year = {1998},
  volume = {351},
  number = {9103},
  pages = {637--641},
  doi = {10.1016/S0140-6736(97)11096-0}
}

@misc{vaswani2017attention,
  author = {Vaswani, Ashish and Shazeer, Noam and Parmar, Niki and Uszkoreit, Jakob},
  title = {Attention Is All You Need},
  year = {2017},
  eprint = {1706.03762},
  archivePrefix = {arXiv},
  primaryClass = {cs.CL}
}

@article{lecun2015deep,
  author = {LeCun, Yann and Bengio, Yoshua and Hinton, Geoffrey},
  title = {Deep learning for IEEE and LLM systems using BERT},
  journal = {Nature},
  year = {2015},
  volume = {521},
  pages = {436--444},
  doi = {10.1038/nature14539}
}

@inproceedings{smith2024hallucinated,
  author = {Smith, Jonathan and Doe, Evelyn},
  title = {Quantum-Accelerated Transformer Pruning for 6G Satellite Mesh Networks},
  booktitle = {IEEE Transactions on Pattern Analysis and Machine Intelligence},
  year = {2024},
  doi = {10.1109/TPAMI.2024.9999999}
}

@article{he2016deep,
  author = {He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},
  title = {Deep Residual Learning for Image Recognition},
  journal = {CVPR},
  year = {2016},
  doi = {10.1109/CVPR.2016.90}
}`;

const ACRONYM_PATTERN = /\b(IEEE|ACM|LLM|LLMs|GPT|BERT|LSTM|CNN|GAN|VAE|NLP|CVPR|ICCV|ECCV|NeurIPS|ICML|ICLR|AAAI|LaTeX|BibTeX|DNA|RNA|COVID-19|IoT|5G|6G|GPU|CPU|FPGA|API|SQL|RGB|MRI|CT|EEG|ECG|MIT|NASA|arXiv|MATLAB|PyTorch|TensorFlow|OpenAI|CUDA)\b/g;

export function protectBibTeXTitle(title: string): { fixed: string; changed: boolean } {
  const stripped = title.trim();
  let changed = false;
  const fixed = stripped.replace(ACRONYM_PATTERN, (match, _p1, offset, fullStr) => {
    const prevChar = offset > 0 ? fullStr[offset - 1] : "";
    const nextChar = offset + match.length < fullStr.length ? fullStr[offset + match.length] : "";
    if (prevChar === "{" && nextChar === "}") return match;
    changed = true;
    return `{${match}}`;
  });
  return { fixed, changed };
}

function normalizeDoi(raw?: string): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .replace(/[.,;\s]+$/, "");
  return /^10\.\d{4,9}\/\S+$/i.test(cleaned) ? cleaned : undefined;
}

function extractArxivId(entry: ParsedBibEntry): string | undefined {
  const candidates = [
    entry.fields.eprint,
    entry.fields.arxivid,
    entry.fields.url,
    entry.fields.journal,
    entry.fields.doi,
  ].filter(Boolean) as string[];

  for (const c of candidates) {
    const m = c.match(/(?:arXiv:|arxiv\.org\/(?:abs|pdf)\/|10\.48550\/arXiv\.)?(\d{4}\.\d{4,5}(?:v\d+)?)/i);
    if (m) return m[1];
  }
  return undefined;
}

function cleanValue(val: string): string {
  let v = val.trim();
  if ((v.startsWith("{") && v.endsWith("}")) || (v.startsWith('"') && v.endsWith('"'))) {
    v = v.slice(1, -1);
  }
  return v.replace(/\s+/g, " ").trim();
}

export function parseInputToEntries(input: string): ParsedBibEntry[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  if (!trimmed.includes("@")) {
    // Support plain list of DOIs or arXiv IDs (one per line)
    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    return lines.map((line, idx): ParsedBibEntry => {
      const doi = normalizeDoi(line);
      const arxivMatch = line.match(/(\d{4}\.\d{4,5}(?:v\d+)?)/);
      if (doi) {
        return {
          raw: line,
          entryType: "article",
          citeKey: `ref${idx + 1}`,
          fields: { doi, title: `DOI Lookup: ${doi}` },
        };
      }
      if (arxivMatch) {
        return {
          raw: line,
          entryType: "misc",
          citeKey: `arxiv_${arxivMatch[1].replace(".", "_")}`,
          fields: {
            eprint: arxivMatch[1],
            archiveprefix: "arXiv",
            title: `arXiv:${arxivMatch[1]}`,
          },
        };
      }
      return {
        raw: line,
        entryType: "misc",
        citeKey: `ref${idx + 1}`,
        fields: { title: line },
      };
    });
  }

  const entries: ParsedBibEntry[] = [];
  const headerRe = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let match: RegExpExecArray | null;

  while ((match = headerRe.exec(trimmed)) !== null) {
    const entryType = match[1].toLowerCase();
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
    const bodyStart = match.index + match[0].length;
    const body = trimmed.slice(bodyStart, i);

    const fields: Record<string, string> = {};
    // Walk top-level key = value pairs
    let pos = 0;
    while (pos < body.length) {
      while (pos < body.length && /[\s,]/.test(body[pos])) pos++;
      const eqIdx = body.indexOf("=", pos);
      if (eqIdx === -1) break;
      const key = body.slice(pos, eqIdx).trim().toLowerCase();
      pos = eqIdx + 1;
      while (pos < body.length && /\s/.test(body[pos])) pos++;
      if (pos >= body.length) break;

      let value = "";
      if (body[pos] === "{") {
        let d = 0;
        const vStart = pos;
        while (pos < body.length) {
          if (body[pos] === "{") d++;
          else if (body[pos] === "}") {
            d--;
            if (d === 0) {
              pos++;
              break;
            }
          }
          pos++;
        }
        value = body.slice(vStart, pos);
      } else if (body[pos] === '"') {
        const vStart = pos;
        pos++;
        while (pos < body.length) {
          if (body[pos] === '"' && body[pos - 1] !== "\\") {
            pos++;
            break;
          }
          pos++;
        }
        value = body.slice(vStart, pos);
      } else {
        const vStart = pos;
        while (pos < body.length && body[pos] !== "," && body[pos] !== "\n") pos++;
        value = body.slice(vStart, pos);
      }
      if (key) fields[key] = cleanValue(value);
    }

    entries.push({ raw, entryType, citeKey, fields });
    headerRe.lastIndex = i + 1;
  }

  return entries;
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
  if (setA.size === 0 || setB.size === 0) return 1;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / Math.max(setA.size, setB.size);
}

function formatBibEntry(entryType: string, citeKey: string, fields: Record<string, string>): string {
  const preferredOrder = [
    "author",
    "title",
    "journal",
    "booktitle",
    "year",
    "volume",
    "number",
    "pages",
    "doi",
    "eprint",
    "archiveprefix",
    "url",
  ];
  const keys = [
    ...preferredOrder.filter((k) => fields[k]),
    ...Object.keys(fields).filter((k) => !preferredOrder.includes(k) && fields[k]),
  ];
  const lines = keys.map((k) => `  ${k} = {${fields[k]}}`);
  return `@${entryType}{${citeKey},\n${lines.join(",\n")}\n}`;
}


function normalizeTitleTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[{}]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function titleJaccard(a: string, b: string): number {
  const tokA = new Set(normalizeTitleTokens(a));
  const tokB = new Set(normalizeTitleTokens(b));
  if (tokA.size === 0 || tokB.size === 0) return 0;
  let inter = 0;
  for (const t of tokA) if (tokB.has(t)) inter++;
  const union = tokA.size + tokB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function firstAuthorSurname(authorField?: string): string {
  const first = (authorField || "").split(/\s+and\s+/i)[0]?.replace(/[{}]/g, "").trim() || "";
  if (!first) return "";
  if (first.includes(",")) return first.split(",")[0].trim().toLowerCase();
  const parts = first.split(/\s+/);
  return (parts[parts.length - 1] || "").toLowerCase();
}

function openAlexAuthors(work: any): string[] {
  if (!Array.isArray(work?.authorships)) return [];
  return work.authorships
    .map((a: any) => String(a?.author?.display_name || ""))
    .filter(Boolean);
}

function pickSameWork(results: any[], title: string, authorField?: string): any | null {
  const surname = firstAuthorSurname(authorField);
  const cleanTitle = title.replace(/[{}]/g, "").trim();
  const ranked = results
    .map((work) => {
      const candidateTitle = String(work?.title || work?.display_name || "");
      const sim = cleanTitle ? titleJaccard(cleanTitle, candidateTitle) : 1;
      const authors = openAlexAuthors(work);
      const authorOk =
        !surname ||
        (authors.length > 0 && authors.some((a) => a.toLowerCase().includes(surname)));
      return { work, sim, authorOk };
    })
    .filter((row) => row.authorOk && (cleanTitle ? row.sim >= 0.85 : true))
    .sort((a, b) => b.sim - a.sim);
  return ranked[0]?.work || null;
}

function isRepositorySource(name?: string, type?: string): boolean {
  if ((type || "").toLowerCase() === "repository") return true;
  return Boolean(
    name &&
      /arxiv|biorxiv|medrxiv|ssrn|zenodo|research square|research archive|repository|citeseer|preprint/i.test(name)
  );
}

function publishedVenueFromOpenAlex(work: any): string | undefined {
  if (!work) return undefined;
  const locs = [work.primary_location, ...(Array.isArray(work.locations) ? work.locations : [])].filter(Boolean);
  for (const loc of locs) {
    const name = loc?.source?.display_name ? String(loc.source.display_name) : "";
    const type = loc?.source?.type ? String(loc.source.type) : "";
    if (!name || !loc?.is_published) continue;
    if (isRepositorySource(name, type)) continue;
    if (type && !/journal|conference/i.test(type)) continue;
    return name;
  }
  return undefined;
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8000): Promise<any | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function auditSingleEntry(entry: ParsedBibEntry, index: number): Promise<AuditResult> {
  const inputDoi = normalizeDoi(entry.fields.doi);
  const inputArxiv = extractArxivId(entry);
  const inputTitle = entry.fields.title || "(Untitled entry)";
  const inputYear = entry.fields.year;
  const issues: AuditIssue[] = [];
  const nextFields: Record<string, string> = { ...entry.fields };
  let nextType = entry.entryType;

  // Local formatting checks
  const { fixed: protectedTitle, changed: titleNeedsBraces } = protectBibTeXTitle(inputTitle);
  if (titleNeedsBraces) {
    issues.push({
      code: "TITLE_CASE",
      severity: "warning",
      message: "Unbraced acronym detected in title (BibTeX will lowercase it unless wrapped in {braces}).",
    });
    nextFields.title = protectedTitle;
  }
  if (!inputYear) {
    issues.push({
      code: "MISSING_YEAR",
      severity: "warning",
      message: "Missing publication year field.",
    });
  }

  let crossrefWork: any = null;
  let openAlexWork: any = null;

  if (inputDoi) {
    const [cr, oa] = await Promise.all([
      fetchJsonWithTimeout(`https://api.crossref.org/works/${encodeURIComponent(inputDoi)}`),
      fetchJsonWithTimeout(`https://api.openalex.org/works/https://doi.org/${encodeURIComponent(inputDoi)}`),
    ]);
    crossrefWork = cr?.message || null;
    openAlexWork = oa?.id ? oa : null;
  } else if (inputArxiv) {
    // Prefer the arXiv DOI record so a title search cannot attach a different paper.
    const baseId = inputArxiv.replace(/v\d+$/i, "");
    const direct = await fetchJsonWithTimeout(
      `https://api.openalex.org/works/https://doi.org/10.48550/arXiv.${encodeURIComponent(baseId)}`
    );
    if (direct?.id) {
      openAlexWork = direct;
    } else {
      const cleanTitle = inputTitle.replace(/[{}]/g, "");
      const searchQuery = cleanTitle.startsWith("arXiv:") ? inputArxiv : cleanTitle;
      const oaList = await fetchJsonWithTimeout(
        `https://api.openalex.org/works?search=${encodeURIComponent(searchQuery)}&per-page=5`
      );
      const results: any[] = oaList?.results || [];
      openAlexWork = cleanTitle.startsWith("arXiv:")
        ? null
        : pickSameWork(results, cleanTitle, entry.fields.author);
    }
  } else if (inputTitle && !inputTitle.startsWith("DOI Lookup:")) {
    const oaList = await fetchJsonWithTimeout(
      `https://api.openalex.org/works?search=${encodeURIComponent(inputTitle.replace(/[{}]/g, ""))}&per-page=5`
    );
    const results: any[] = oaList?.results || [];
    openAlexWork = pickSameWork(results, inputTitle, entry.fields.author);
  }

  const source: AuditResult["source"] =
    crossrefWork && openAlexWork
      ? "Crossref + OpenAlex"
      : crossrefWork
        ? "Crossref"
        : openAlexWork
          ? "OpenAlex"
          : "Local Parser";

  // An arXiv DOI is registered with DataCite, so Crossref 404 plus an OpenAlex
  // failure (including HTTP 429) is not evidence of a hallucinated DOI.
  const inputIsArxivDoi = Boolean(inputDoi && isArxivDoi(inputDoi));

  // Case 1: DOI was provided, but NEITHER Crossref NOR OpenAlex found it -> Hallucinated / Invalid DOI
  if (inputDoi && !inputIsArxivDoi && !crossrefWork && !openAlexWork) {
    issues.unshift({
      code: "DOI_NOT_FOUND",
      severity: "error",
      message: `DOI "${inputDoi}" does not resolve in Crossref or OpenAlex. High likelihood of an AI-hallucinated or malformed DOI.`,
    });
    return {
      id: `${entry.citeKey}-${index}`,
      citeKey: entry.citeKey,
      entryType: entry.entryType,
      inputTitle,
      inputDoi,
      inputArxiv,
      inputYear,
      status: "hallucinated",
      issues,
      cleanedBibtex: `% [ACTION REQUIRED: DOI ${inputDoi} NOT FOUND — VERIFY OR REMOVE]\n${formatBibEntry(nextType, entry.citeKey, nextFields)}`,
      source: "Crossref + OpenAlex",
    };
  }

  const canonicalTitle: string | undefined =
    crossrefWork?.title?.[0] || openAlexWork?.title || undefined;
  const canonicalDoiRaw: string | undefined =
    crossrefWork?.DOI || openAlexWork?.doi || inputDoi;
  let canonicalDoi = normalizeDoi(canonicalDoiRaw);
  const crossrefVenue: string | undefined = crossrefWork?.["container-title"]?.[0] || undefined;
  const openAlexVenue = publishedVenueFromOpenAlex(openAlexWork);
  let canonicalVenue: string | undefined =
    (crossrefVenue && !isRepositorySource(crossrefVenue, crossrefWork?.type) ? crossrefVenue : undefined) ||
    openAlexVenue ||
    undefined;
  let canonicalYear: string | undefined =
    String(
      crossrefWork?.published?.["date-parts"]?.[0]?.[0] ||
        crossrefWork?.issued?.["date-parts"]?.[0]?.[0] ||
        openAlexWork?.publication_year ||
        ""
    ) || undefined;

  const canonicalAuthors: string | undefined = crossrefWork?.author
    ? crossrefWork.author
        .slice(0, 6)
        .map((a: any) => [a.family, a.given].filter(Boolean).join(", "))
        .join(" and ")
    : openAlexWork?.authorships
      ? openAlexWork.authorships
          .slice(0, 6)
          .map((a: any) => a.author?.display_name)
          .filter(Boolean)
          .join(" and ")
      : undefined;

  // Case 2: Retraction detection via OpenAlex or Crossref
  const crUpdatedBy = Array.isArray(crossrefWork?.["updated-by"]) ? crossrefWork["updated-by"] : [];
  const crRetracted = crUpdatedBy.some((u: any) =>
    String(u.type || u.label || "").toLowerCase().includes("retract")
  );
  const oaRetracted = Boolean(openAlexWork?.is_retracted);

  if (oaRetracted || crRetracted) {
    const retractionNote = oaRetracted
      ? "Flagged as RETRACTED in OpenAlex scholarly metadata."
      : "Crossref updated-by metadata indicates a formal Retraction notice.";
    issues.unshift({
      code: "RETRACTED",
      severity: "error",
      message: retractionNote,
    });
    return {
      id: `${entry.citeKey}-${index}`,
      citeKey: entry.citeKey,
      entryType: entry.entryType,
      inputTitle,
      inputDoi,
      inputArxiv,
      inputYear,
      status: "retracted",
      issues,
      canonicalTitle,
      canonicalDoi,
      canonicalVenue,
      canonicalYear,
      canonicalAuthors,
      retractionNote,
      cleanedBibtex: `% [REMOVED / FLAGGED RETRACTED: ${canonicalDoi || entry.citeKey}]\n% ${retractionNote}\n`,
      source,
    };
  }

  // Case 3: Title mismatch check (catches mismatched or hallucinated DOI attached to wrong paper)
  if (
    canonicalTitle &&
    !inputTitle.startsWith("DOI Lookup:") &&
    !inputTitle.startsWith("arXiv:") &&
    inputDoi
  ) {
    const sim = titleSimilarity(inputTitle, canonicalTitle);
    if (sim < 0.35) {
      issues.unshift({
        code: "TITLE_MISMATCH",
        severity: "error",
        message: `DOI resolves to a different paper: "${canonicalTitle}" (similarity ${Math.round(sim * 100)}%).`,
      });
      return {
        id: `${entry.citeKey}-${index}`,
        citeKey: entry.citeKey,
        entryType: entry.entryType,
        inputTitle,
        inputDoi,
        inputArxiv,
        inputYear,
        status: "hallucinated",
        issues,
        canonicalTitle,
        canonicalDoi,
        canonicalVenue,
        canonicalYear,
        canonicalAuthors,
        cleanedBibtex: `% [WARNING: DOI MISMATCH — Resolves to "${canonicalTitle}"]\n${formatBibEntry(nextType, entry.citeKey, nextFields)}`,
        source,
      };
    }
  }

  // Crossref title+author fallback. Used when OpenAlex has no published venue,
  // including when OpenAlex search or DOI lookup returns 429.
  let publishedMatchDoi: string | undefined;
  let publishedMatchYear: string | undefined;
  if (inputArxiv && (!canonicalVenue || canonicalVenue.toLowerCase().includes("arxiv"))) {
    const lookupTitle = (!inputTitle.startsWith("arXiv:") && !inputTitle.startsWith("DOI Lookup:") ? inputTitle : canonicalTitle) || "";
    const lookupAuthor = entry.fields.author || canonicalAuthors || "";
    const match = await lookupPublishedVersion({
      arxivId: inputArxiv,
      title: lookupTitle,
      authors: lookupAuthor,
      year: inputYear || canonicalYear,
    });
    if (match) {
      canonicalVenue = match.venue;
      publishedMatchDoi = match.doi;
      publishedMatchYear = match.year;
      if (match.year) canonicalYear = match.year;
      if (match.type === "proceedings-article") nextType = "inproceedings";
    }
  } else if (inputArxiv && canonicalVenue && !canonicalVenue.toLowerCase().includes("arxiv")) {
    const lookupTitle = (!inputTitle.startsWith("arXiv:") && !inputTitle.startsWith("DOI Lookup:") ? inputTitle : canonicalTitle) || "";
    const lookupAuthor = entry.fields.author || canonicalAuthors || "";
    const match = await lookupPublishedVersion({
      arxivId: inputArxiv,
      title: lookupTitle,
      authors: lookupAuthor,
      year: inputYear,
    });
    if (match?.doi) publishedMatchDoi = match.doi;
    if (match?.year && !publishedMatchYear) publishedMatchYear = match.year;
  }

  // Case 4: arXiv preprint upgraded to published journal/conference venue
  if (inputArxiv && canonicalVenue && !canonicalVenue.toLowerCase().includes("arxiv")) {
    nextType = /(proceedings|conference|neurips|neural information processing|cvpr|iccv|eccv|iclr|icml|acl|emnlp|naacl)/i.test(canonicalVenue)
      ? "inproceedings"
      : "article";
    if (/^neural information processing systems$/i.test(canonicalVenue.trim())) {
      canonicalVenue = "Advances in Neural Information Processing Systems (NeurIPS)";
    }
    if (canonicalTitle) nextFields.title = protectBibTeXTitle(canonicalTitle).fixed;
    if (canonicalAuthors && !nextFields.author) nextFields.author = canonicalAuthors;
    if (nextType === "inproceedings") nextFields.booktitle = canonicalVenue;
    else nextFields.journal = canonicalVenue;
    if (publishedMatchYear) nextFields.year = publishedMatchYear;
    else if (canonicalYear) nextFields.year = canonicalYear;
    const publishedDoi = publishedDoiOrUndefined(publishedMatchDoi) || publishedDoiOrUndefined(canonicalDoi);
    if (publishedDoi) {
      nextFields.doi = publishedDoi;
      canonicalDoi = publishedDoi;
    } else {
      delete nextFields.doi;
      canonicalDoi = undefined;
      if (inputArxiv && !nextFields.eprint) nextFields.eprint = inputArxiv.replace(/v\d+$/i, "");
    }

    issues.unshift({
      code: "ARXIV_PUBLISHED",
      severity: "info",
      message: `Published version found in ${canonicalVenue}${canonicalYear ? ` (${canonicalYear})` : ""}. Upgraded BibTeX automatically.`,
    });

    return {
      id: `${entry.citeKey}-${index}`,
      citeKey: entry.citeKey,
      entryType: nextType,
      inputTitle,
      inputDoi,
      inputArxiv,
      inputYear,
      status: "arxiv-upgraded",
      issues,
      canonicalTitle,
      canonicalDoi,
      canonicalVenue,
      canonicalYear,
      canonicalAuthors,
      cleanedBibtex: formatBibEntry(nextType, entry.citeKey, nextFields),
      source,
    };
  }

  // Enrich clean fields if user pasted bare DOI
  if (inputTitle.startsWith("DOI Lookup:") && canonicalTitle) {
    nextFields.title = protectBibTeXTitle(canonicalTitle).fixed;
    if (canonicalAuthors) nextFields.author = canonicalAuthors;
    if (canonicalVenue) nextFields.journal = canonicalVenue;
    if (canonicalYear) nextFields.year = canonicalYear;
    if (canonicalDoi) nextFields.doi = canonicalDoi;
  }

  const status: AuditStatus = issues.length > 0 ? "formatting" : "verified";

  return {
    id: `${entry.citeKey}-${index}`,
    citeKey: entry.citeKey,
    entryType: nextType,
    inputTitle: nextFields.title || inputTitle,
    inputDoi,
    inputArxiv,
    inputYear: nextFields.year || inputYear,
    status,
    issues,
    canonicalTitle,
    canonicalDoi,
    canonicalVenue,
    canonicalYear,
    canonicalAuthors,
    cleanedBibtex: formatBibEntry(nextType, entry.citeKey, nextFields),
    source,
  };
}

export async function auditBibliography(input: string): Promise<AuditResult[]> {
  const entries = parseInputToEntries(input);
  const results: AuditResult[] = [];
  // Process in small batches of 4 to stay polite to Crossref/OpenAlex rate limits
  for (let i = 0; i < entries.length; i += 4) {
    const batch = entries.slice(i, i + 4);
    const batchResults = await Promise.all(
      batch.map((entry, offset) => auditSingleEntry(entry, i + offset))
    );
    results.push(...batchResults);
  }
  return results;
}
