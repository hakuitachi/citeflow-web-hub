import { latexToOmmlInline, latexToOmmlPara } from "./latexToOmml";
import katex from "katex";
import JSZip from "jszip";

export const SAMPLE_CHATGPT_OUTPUT = `### Scaled Dot-Product Attention Derivation

In a Transformer layer, given queries \\(Q \\in \\mathbb{R}^{n \\times d_k}\\), keys \\(K \\in \\mathbb{R}^{m \\times d_k}\\), and values \\(V \\in \\mathbb{R}^{m \\times d_v}\\), the attention weights are computed as [1]:

\\[
\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\left(\\frac{Q K^\\top}{\\sqrt{d_k}}\\right) V
\\]

Dividing by \\(\\sqrt{d_k}\\) prevents the dot products from growing large in magnitude, which would push the softmax gradient toward zero [2].

| Model Variant | Complexity per Layer | Sequential Ops | Max Path Length |
| --- | --- | --- | --- |
| Self-Attention | \\(O(n^2 \\cdot d)\\) | \\(O(1)\\) | \\(O(1)\\) |
| Recurrent (RNN) | \\(O(n \\cdot d^2)\\) | \\(O(n)\\) | \\(O(n)\\) |
| Convolutional | \\(O(k \\cdot n \\cdot d^2)\\) | \\(O(1)\\) | \\(O(\\log_k(n))\\) |

For multi-head projections with \\(h = 8\\) heads, we concatenate:

\\[
\\operatorname{MultiHead}(Q, K, V) = \\operatorname{Concat}(\\text{head}_1, \\dots, \\text{head}_h) W^O
\\]`;

export const SAMPLE_CLAUDE_OUTPUT = `## Remaining Useful Life (RUL) Degradation Model

Under a Wiener process with drift \\(\\mu > 0\\) and diffusion \\(\\sigma > 0\\), the health indicator evolves as:

\\[
X(t) = X(0) + \\mu t + \\sigma B(t)
\\]

The first-hitting-time probability density for failure threshold \\(w\\) follows an Inverse Gaussian distribution:

\\[
f_T(t) = \\frac{w - X(0)}{\\sqrt{2\\pi \\sigma^2 t^3}} \\exp\\left(-\\frac{(w - X(0) - \\mu t)^2}{2\\sigma^2 t}\\right)
\\]

| Parameter | Physical Meaning | Typical Unit |
| --- | --- | --- |
| \\(\\mu\\) | Drift degradation rate | mm/h |
| \\(\\sigma\\) | Stochastic volatility | mm/\\(\\sqrt{\\text{h}}\\) |
| \\(w\\) | Critical failure threshold | mm |`;

export interface CleanOptions {
  stripCitations: boolean;
  booktabsTables: boolean;
}

export function normalizeToObsidianMarkdown(raw: string, opts: CleanOptions): string {
  let text = raw.replace(/\r\n/g, "\n");

  // Convert display math \[ ... \] -> $$ ... $$
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => `\n$$\n${inner.trim()}\n$$\n`);

  // Convert inline math \( ... \) -> $...$
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => `$${inner.trim()}$`);

  // Single-line display math $$...$$ -> block form used by the converters.
  text = text.replace(/^\$\$(.+?)\$\$$/gm, (_m, inner) => `$$\n${inner.trim()}\n$$`);

  // Trim spaces inside paired inline math without eating spaces between equations.
  text = text.replace(/(?<!\$)\$(?!\$)([^$\n]+?)\$(?!\$)/g, (_m, inner) => `$${inner.trim()}$`);

  if (opts.stripCitations) {
    text = text.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, "");
  }

  return text.replace(/\n{3,}/g, "\n\n").trim();
}

function escapeLatexText(text: string): string {
  // Preserve inline $...$ while escaping plain text around it
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts
    .map((part) => {
      if (part.startsWith("$") && part.endsWith("$")) return part;
      return part
        .replace(/&/g, "\\&")
        .replace(/%/g, "\\%")
        .replace(/#/g, "\\#")
        .replace(/_/g, "\\_");
    })
    .join("");
}

function convertMarkdownTableToLatex(tableLines: string[], booktabs: boolean): string {
  const rows = tableLines
    .map((line) =>
      line
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim())
    )
    .filter((cells) => cells.length > 0 && !cells.every((c) => /^:?-{2,}:?$/.test(c)));

  if (rows.length === 0) return "";
  const colCount = rows[0].length;
  const colSpec = "l".repeat(colCount);
  const topRule = booktabs ? "\\toprule" : "\\hline";
  const midRule = booktabs ? "\\midrule" : "\\hline";
  const botRule = booktabs ? "\\bottomrule" : "\\hline";

  const header = rows[0].map((c) => `\\textbf{${escapeLatexText(c)}}`).join(" & ") + " \\\\";
  const body = rows
    .slice(1)
    .map((r) => r.map((c) => escapeLatexText(c)).join(" & ") + " \\\\")
    .join("\n    ");

  return [
    "\\begin{table}[htbp]",
    "  \\centering",
    `  \\begin{tabular}{${colSpec}}`,
    `    ${topRule}`,
    `    ${header}`,
    `    ${midRule}`,
    body ? `    ${body}` : "",
    `    ${botRule}`,
    "  \\end{tabular}",
    "\\end{table}",
  ]
    .filter(Boolean)
    .join("\n");
}

export function convertToCleanLatex(raw: string, opts: CleanOptions): string {
  const md = normalizeToObsidianMarkdown(raw, opts);
  const lines = md.split("\n");
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      out.push("\\begin{verbatim}");
      out.push(...code);
      out.push("\\end{verbatim}");
      i++;
      continue;
    }

    // Display math block $$ ... $$
    if (line.trim() === "$$") {
      const mathLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "$$") {
        mathLines.push(lines[i]);
        i++;
      }
      out.push("\\begin{equation}");
      out.push("  " + mathLines.join("\n  ").trim());
      out.push("\\end{equation}");
      i++;
      continue;
    }

    // Markdown table block
    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---")) {
      const tbl: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tbl.push(lines[i]);
        i++;
      }
      out.push(convertMarkdownTableToLatex(tbl, opts.booktabsTables));
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const cmd = level === 1 ? "section" : level === 2 ? "subsection" : "subsubsection";
      out.push(`\\${cmd}{${escapeLatexText(hMatch[2].trim())}}`);
      i++;
      continue;
    }

    // Bold & italic
    let processed = line
      .replace(/\*\*(.+?)\*\*/g, "\\textbf{$1}")
      .replace(/\*(.+?)\*/g, "\\emph{$1}");
    out.push(escapeLatexText(processed));
    i++;
  }

  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInlineWithKatex(line: string, outputMode: "htmlAndMathml" | "mathml" = "htmlAndMathml"): string {
  const parts = line.split(/(\$[^$]+\$)/g);
  return parts
    .map((part) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        const expr = part.slice(1, -1);
        try {
          return katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
            output: outputMode,
          });
        } catch {
          return `<code>${escapeHtml(expr)}</code>`;
        }
      }
      return escapeHtml(part)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code class=\"px-1 py-0.5 rounded bg-slate-100 text-xs font-mono\">$1</code>");
    })
    .join("");
}

export function renderPreviewHtml(raw: string, opts: CleanOptions, forWordClipboard = false): string {
  const md = normalizeToObsidianMarkdown(raw, opts);
  const lines = md.split("\n");
  const html: string[] = [];
  const mode = forWordClipboard ? "mathml" : "htmlAndMathml";
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "$$") {
      const mathLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "$$") {
        mathLines.push(lines[i]);
        i++;
      }
      const expr = mathLines.join("\n").trim();
      try {
        const rendered = katex.renderToString(expr, {
          displayMode: true,
          throwOnError: false,
          output: mode,
        });
        html.push(`<div class="my-4 overflow-x-auto py-1">${rendered}</div>`);
      } catch {
        html.push(`<pre class="my-3 rounded bg-slate-100 p-3 text-xs">${escapeHtml(expr)}</pre>`);
      }
      i++;
      continue;
    }

    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---")) {
      const tbl: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tbl.push(lines[i]);
        i++;
      }
      const rows = tbl
        .map((l) =>
          l
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim())
        )
        .filter((cells) => cells.length > 0 && !cells.every((c) => /^:?-{2,}:?$/.test(c)));

      if (rows.length > 0) {
        const headCells = rows[0]
          .map(
            (c) =>
              `<th style="border:1px solid #cbd5e1;padding:8px 12px;text-align:left;background:#f8fafc;font-weight:600;">${renderInlineWithKatex(c, mode)}</th>`
          )
          .join("");
        const bodyRows = rows
          .slice(1)
          .map(
            (r) =>
              `<tr>${r
                .map(
                  (c) =>
                    `<td style="border:1px solid #cbd5e1;padding:8px 12px;">${renderInlineWithKatex(c, mode)}</td>`
                )
                .join("")}</tr>`
          )
          .join("");
        html.push(
          `<div class="my-4 overflow-x-auto"><table style="border-collapse:collapse;width:100%;font-size:14px;"><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`
        );
      }
      continue;
    }

    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const tag = level === 1 ? "h2" : level === 2 ? "h3" : "h4";
      const cls =
        level === 1
          ? "text-xl font-semibold text-slate-900 mt-5 mb-2"
          : level === 2
            ? "text-lg font-semibold text-slate-900 mt-4 mb-2"
            : "text-base font-semibold text-slate-900 mt-4 mb-1.5";
      html.push(`<${tag} class="${cls}">${renderInlineWithKatex(hMatch[2].trim(), mode)}</${tag}>`);
      i++;
      continue;
    }

    if (line.trim() === "") {
      i++;
      continue;
    }

    html.push(`<p class="my-2.5 leading-7 text-slate-700">${renderInlineWithKatex(line, mode)}</p>`);
    i++;
  }

  return html.join("\n");
}

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function docxTextRun(text: string, opts?: { bold?: boolean; sizeHalfPt?: number; italic?: boolean; monospace?: boolean }): string {
  const rPr: string[] = [];
  if (opts?.bold) rPr.push("<w:b/>");
  if (opts?.italic) rPr.push("<w:i/>");
  if (opts?.sizeHalfPt) rPr.push(`<w:sz w:val="${opts.sizeHalfPt}"/><w:szCs w:val="${opts.sizeHalfPt}"/>`);
  if (opts?.monospace) rPr.push('<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>');
  const rPrXml = rPr.length ? `<w:rPr>${rPr.join("")}</w:rPr>` : "";
  return `<w:r>${rPrXml}<w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r>`;
}

function buildDocxParagraph(text: string, opts?: { bold?: boolean; sizeHalfPt?: number; italic?: boolean; monospace?: boolean }): string {
  if (opts?.monospace) {
    return `<w:p>${docxTextRun(text, opts)}</w:p>`;
  }
  const cleaned = text.replace(/\*\*(.+?)\*\*/g, "$1");
  const parts = cleaned.split(/(\$[^$]+\$)/g);
  const runs = parts.map((part) => {
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return latexToOmmlInline(part.slice(1, -1));
    }
    const bold = Boolean(opts?.bold) || /^\*\*.+\*\*$/.test(text.trim());
    return part ? docxTextRun(part, { ...opts, bold: opts?.bold || bold }) : "";
  }).join("");
  return `<w:p>${runs}</w:p>`;
}

function buildDocxTable(rows: string[][]): string {
  const trs = rows
    .map((row, rowIdx) => {
      const tcs = row
        .map((cell) => {
          const shd = rowIdx === 0 ? '<w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>' : "";
          const p = buildDocxParagraph(cell, { bold: rowIdx === 0, sizeHalfPt: 20 });
          return `<w:tc><w:tcPr>${shd}</w:tcPr>${p}</w:tc>`;
        })
        .join("");
      return `<w:tr>${trsSafe(tcs)}</w:tr>`;
    })
    .join("");
  return `<w:tbl><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/></w:tblBorders></w:tblPr>${trs}</w:tbl>`;
}

function trsSafe(s: string): string {
  return s;
}

export async function generateDocxBlob(raw: string, opts: CleanOptions): Promise<Blob> {
  const md = normalizeToObsidianMarkdown(raw, opts);
  const lines = md.split("\n");
  const bodyBlocks: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        bodyBlocks.push(buildDocxParagraph(lines[i], { monospace: true, sizeHalfPt: 20 }));
        i++;
      }
      i++;
      continue;
    }

    if (line.trim() === "$$") {
      const mathLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "$$") {
        mathLines.push(lines[i]);
        i++;
      }
      const expr = mathLines.join(" ").trim();
      bodyBlocks.push(`<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${latexToOmmlPara(expr)}</w:p>`);
      i++;
      continue;
    }

    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---")) {
      const tbl: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tbl.push(lines[i]);
        i++;
      }
      const rows = tbl
        .map((l) =>
          l
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim())
        )
        .filter((cells) => cells.length > 0 && !cells.every((c) => /^:?-{2,}:?$/.test(c)));
      if (rows.length > 0) bodyBlocks.push(buildDocxTable(rows));
      continue;
    }

    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const size = hMatch[1].length === 1 ? 32 : hMatch[1].length === 2 ? 28 : 24;
      bodyBlocks.push(buildDocxParagraph(hMatch[2].trim(), { bold: true, sizeHalfPt: size }));
      i++;
      continue;
    }

    if (line.trim()) {
      bodyBlocks.push(buildDocxParagraph(line.trim(), { sizeHalfPt: 22 }));
    }
    i++;
  }

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">
  <w:body>
    ${bodyBlocks.join("\n    ")}
    <w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>
  </w:body>
</w:document>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const zip = new JSZip();
  zip.file("[Content_Types].xml", contentTypes);
  zip.file("_rels/.rels", rels);
  zip.file("word/document.xml", documentXml);

  return zip.generateAsync({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}
