export type TableInputFormat = "csv" | "tsv" | "markdown";
export type VenuePreset = "neurips" | "ieee" | "icml";
export type ColumnOptimization = "max" | "min" | "none";

export interface ParsedTable {
  format: TableInputFormat;
  headers: string[];
  rows: string[][];
  numericColumns: boolean[];
  defaultOptimization: ColumnOptimization[];
}

export interface LatexTableOptions {
  venue: VenuePreset;
  useSiunitx: boolean;
  underlineSecondBest: boolean;
  useResizebox: boolean;
  caption: string;
  label: string;
  columnModes: ColumnOptimization[];
}

export interface RankedCell {
  raw: string;
  cleanDisplay: string;
  numericValue: number | null;
  isBest: boolean;
  isSecondBest: boolean;
}

export interface GeneratedLatexResult {
  latex: string;
  packages: string[];
  rankedRows: RankedCell[][];
}

export const SAMPLE_PRESETS: {
  id: string;
  label: string;
  venue: VenuePreset;
  caption: string;
  tableLabel: string;
  data: string;
}[] = [
  {
    id: "neurips-benchmark",
    label: "NeurIPS Benchmark (↑/↓)",
    venue: "neurips",
    caption: "Main benchmark comparison on synthetic ImageNet-S validation split. Best values are bolded; second-best are underlined.",
    tableLabel: "tab:main-benchmark",
    data: `Model,Top-1 Acc (%) ↑,Macro-F1 ↑,Latency (ms) ↓,Params (M) ↓,Throughput (img/s) ↑
ResNet-50,76.4 ± 0.2,74.8,4.2,25.6,1120
ViT-B/16,81.8 ± 0.3,80.1,11.8,86.6,412
ConvNeXt-T,82.1 ± 0.2,80.9,6.5,28.6,784
Swin-T,81.3 ± 0.2,79.7,7.9,28.3,695
EVA-02-B,83.4 ± 0.1,82.2,13.4,86.0,368
Proposed-Net,84.6 ± 0.1,83.5,5.1,24.1,980`,
  },
  {
    id: "ieee-ablation",
    label: "IEEE Ablation Study",
    venue: "ieee",
    caption: "Ablation study of architectural modules under identical training budget on synthetic benchmark.",
    tableLabel: "tab:ablation-study",
    data: `Configuration,mAP@50 (%),BLEU-4,MAE ↓,FLOPs (G) ↓
Baseline (Backbone Only),68.4,31.2,0.148,18.4
+ Multi-Scale Pyramid,71.9,33.6,0.126,19.7
+ Cross-Attention Gate,74.2,35.1,0.109,21.2
+ Cosine Warmup Schedule,75.1,35.8,0.102,21.2
Full Model (Ours),77.8,37.4,0.089,19.1`,
  },
  {
    id: "iclr-markdown",
    label: "ICLR Markdown Table",
    venue: "icml",
    caption: "Efficiency and perplexity comparison across quantization bit-widths on synthetic evaluation set.",
    tableLabel: "tab:quant-results",
    data: `| Method | Bits | Perplexity ↓ | MMLU (%) ↑ | Memory (GB) ↓ | Speedup ↑ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| FP16 Baseline | 16 | **5.42** | 68.4 | 14.2 | 1.00x |
| LLM.int8() | 8 | 5.47 | 68.1 | 7.6 | 1.24x |
| AWQ-4bit | 4 | 5.61 | 67.3 | 4.1 | 2.65x |
| GPTQ-4bit | 4 | 5.68 | 66.9 | 4.2 | 2.48x |
| SpinQuant-4bit | 4 | 5.49 | **68.2** | **3.9** | **2.82x** |`,
  },
];

function stripMarkdownDecorators(cell: string): string {
  return cell
    .trim()
    .replace(/^\*\*(.+)\*\*$/, "$1")
    .replace(/^__(.+)__$/, "$1")
    .replace(/^\\textbf\{(.+)\}$/, "$1")
    .replace(/^\\underline\{(.+)\}$/, "$1")
    .trim();
}

export function extractPrimaryNumber(raw: string): number | null {
  const cleaned = stripMarkdownDecorators(raw)
    .replace(/,/g, "")
    .replace(/\$/g, "")
    .trim();
  if (!cleaned || cleaned === "-" || cleaned === "—" || cleaned === "N/A") return null;

  // Match leading signed number before optional ±, +/-, %, x, etc.
  const m = cleaned.match(/^([+-]?\d+(?:\.\d+)?)(?:\s*(?:±|\+\/-|\+\\-).*|\s*%|\s*x)?$/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) ? n : null;
}

export function inferColumnOptimization(header: string, isNumeric: boolean): ColumnOptimization {
  if (!isNumeric) return "none";
  const h = header.toLowerCase();
  if (/(↓|latency|error|\berr\b|loss|ppl|perplexity|param|flop|macs|\bmae\b|rmse|\bmse\b|time|memory|\bmem\b|cost|size|bits)/.test(h)) {
    return "min";
  }
  if (/(↑|acc|accuracy|\bf1\b|bleu|rouge|auc|map|ndcg|mrr|score|psnr|ssim|iou|recall|prec|throughput|fps|speed|mmlu|gain)/.test(h)) {
    return "max";
  }
  return "max";
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        cells.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
  }
  cells.push(current.trim());
  return cells;
}

export function detectAndParseTable(input: string): ParsedTable | null {
  const lines = input
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length < 2) return null;

  let format: TableInputFormat = "csv";
  let grid: string[][] = [];

  const pipeLines = lines.filter((l) => l.includes("|"));
  const tabLines = lines.filter((l) => l.includes("\t"));

  if (pipeLines.length >= 2 && lines[0].includes("|")) {
    format = "markdown";
    const parsed = lines
      .filter((l) => !/^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(l))
      .map((l) => {
        const trimmed = l.replace(/^\|/, "").replace(/\|$/, "");
        return trimmed.split("|").map((c) => c.trim());
      });
    grid = parsed;
  } else if (tabLines.length >= Math.max(1, Math.floor(lines.length / 2))) {
    format = "tsv";
    grid = lines.map((l) => l.split("\t").map((c) => c.trim()));
  } else {
    format = "csv";
    grid = lines.map(parseCsvLine);
  }

  if (grid.length < 2) return null;
  const colCount = Math.max(...grid.map((r) => r.length));
  if (colCount < 2) return null;

  const normalizeRow = (r: string[]) =>
    Array.from({ length: colCount }, (_, idx) => (r[idx] ?? "").trim());

  const headers = normalizeRow(grid[0]);
  const rows = grid.slice(1).map(normalizeRow);

  const numericColumns = headers.map((_, colIdx) => {
    let numericCount = 0;
    let nonEmpty = 0;
    for (const r of rows) {
      const cell = r[colIdx];
      if (!cell || cell === "-" || cell === "—") continue;
      nonEmpty++;
      if (extractPrimaryNumber(cell) !== null) numericCount++;
    }
    return nonEmpty > 0 && numericCount / nonEmpty >= 0.7;
  });

  const defaultOptimization = headers.map((h, i) => inferColumnOptimization(h, numericColumns[i]));

  return {
    format,
    headers,
    rows,
    numericColumns,
    defaultOptimization,
  };
}

function escapeLatexText(text: string): string {
  return text
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/↑/g, "$\\uparrow$")
    .replace(/↓/g, "$\\downarrow$")
    .replace(/±/g, "$\\pm$");
}

function computeSiunitxFormat(rows: string[][], colIdx: number): {
  spec: string;
  compatible: boolean;
} {
  let maxInt = 1;
  let maxDec = 0;
  let hasSign = false;
  for (const r of rows) {
    const clean = stripMarkdownDecorators(r[colIdx]);
    if (!clean || clean === "-" || clean === "—") continue;
    // Plain number only for clean S column; cells with ± or % or x stay as c/r or wrapped
    if (!/^[+-]?\d+(?:\.\d+)?$/.test(clean.replace(/,/g, ""))) {
      return { spec: "c", compatible: false };
    }
    const stripped = clean.replace(/,/g, "");
    if (stripped.startsWith("-") || stripped.startsWith("+")) hasSign = true;
    const unsigned = stripped.replace(/^[+-]/, "");
    const [intPart, decPart = ""] = unsigned.split(".");
    maxInt = Math.max(maxInt, intPart.length);
    maxDec = Math.max(maxDec, decPart.length);
  }
  const signPrefix = hasSign ? "-" : "";
  const fmt = maxDec > 0 ? `${signPrefix}${maxInt}.${maxDec}` : `${signPrefix}${maxInt}`;
  return { spec: `S[table-format=${fmt}]`, compatible: true };
}

export function generateBooktabsLatex(
  table: ParsedTable,
  options: LatexTableOptions
): GeneratedLatexResult {
  const { headers, rows, numericColumns } = table;
  const colCount = headers.length;

  // Compute best and second-best values per column
  const colBest: (number | null)[] = Array(colCount).fill(null);
  const colSecond: (number | null)[] = Array(colCount).fill(null);

  for (let c = 0; c < colCount; c++) {
    const mode = options.columnModes[c] ?? "none";
    if (mode === "none") continue;
    const uniqueVals = Array.from(
      new Set(
        rows
          .map((r) => extractPrimaryNumber(r[c]))
          .filter((n): n is number => n !== null)
      )
    );
    if (uniqueVals.length === 0) continue;
    uniqueVals.sort((a, b) => (mode === "max" ? b - a : a - b));
    colBest[c] = uniqueVals[0] ?? null;
    colSecond[c] = uniqueVals.length > 1 ? uniqueVals[1] : null;
  }

  const rankedRows: RankedCell[][] = rows.map((row) =>
    row.map((cell, c) => {
      const cleanDisplay = stripMarkdownDecorators(cell);
      const numericValue = extractPrimaryNumber(cell);
      const isBest = numericValue !== null && colBest[c] !== null && numericValue === colBest[c];
      const isSecondBest =
        options.underlineSecondBest &&
        !isBest &&
        numericValue !== null &&
        colSecond[c] !== null &&
        numericValue === colSecond[c];
      return { raw: cell, cleanDisplay, numericValue, isBest, isSecondBest };
    })
  );

  // Determine column specs
  let usedSiunitx = false;
  const colSpecs: string[] = [];
  const isSCol: boolean[] = [];

  for (let c = 0; c < colCount; c++) {
    if (c === 0 && !numericColumns[c]) {
      colSpecs.push("l");
      isSCol.push(false);
    } else if (options.useSiunitx && numericColumns[c]) {
      const si = computeSiunitxFormat(rows, c);
      if (si.compatible) {
        colSpecs.push(si.spec);
        isSCol.push(true);
        usedSiunitx = true;
      } else {
        colSpecs.push("c");
        isSCol.push(false);
      }
    } else if (numericColumns[c]) {
      colSpecs.push("c");
      isSCol.push(false);
    } else {
      colSpecs.push("l");
      isSCol.push(false);
    }
  }

  const packages = ["booktabs"];
  if (usedSiunitx) packages.push("siunitx");
  if (options.useResizebox) packages.push("graphicx");

  const envName = options.venue === "ieee" ? "table*" : "table";
  const fontCmd = options.venue === "ieee" ? "\\footnotesize" : "\\small";
  const headerCells = headers.map((h, c) => {
    const escaped = escapeLatexText(stripMarkdownDecorators(h));
    if (isSCol[c]) return `{\\textbf{${escaped}}}`;
    return `\\textbf{${escaped}}`;
  });

  const bodyLines = rankedRows.map((row) => {
    const formatted = row.map((cell, c) => {
      const clean = cell.cleanDisplay;
      if (isSCol[c]) {
        const plain = clean.replace(/,/g, "");
        if (cell.isBest) return `\\bfseries ${plain}`;
        if (cell.isSecondBest) return `{\\underline{${plain}}}`;
        return plain || "{--}";
      }
      const escaped = escapeLatexText(clean);
      if (cell.isBest) return `\\textbf{${escaped}}`;
      if (cell.isSecondBest) return `\\underline{${escaped}}`;
      return escaped || "--";
    });
    return `    ${formatted.join(" & ")} \\\\`;
  });

  const lines: string[] = [];
  lines.push(`% Required packages: \\usepackage{${packages.join(", ")}}`);
  if (usedSiunitx) {
    lines.push("% Tip: Add \\sisetup{detect-weight,mode=text} in your preamble for bold S-column values.");
  }
  lines.push(`\\begin{${envName}}[t]`);
  lines.push("  \\centering");
  lines.push(`  ${fontCmd}`);
  if (options.venue === "neurips" || options.venue === "icml") {
    lines.push("  \\setlength{\\tabcolsep}{6pt}");
  }
  const safeCaption = escapeLatexText(options.caption.trim() || "Experimental benchmark results.");
  const safeLabel = options.label.trim().replace(/[^a-zA-Z0-9:_-]/g, "") || "tab:results";
  lines.push(`  \\caption{${safeCaption}}`);
  lines.push(`  \\label{${safeLabel}}`);
  if (usedSiunitx) {
    lines.push("  \\sisetup{detect-weight,mode=text}");
  }
  if (options.useResizebox) {
    lines.push("  \\resizebox{\\linewidth}{!}{%");
  }
  lines.push(`  \\begin{tabular}{${colSpecs.join(" ")}}`);
  lines.push("    \\toprule");
  lines.push(`    ${headerCells.join(" & ")} \\\\`);
  lines.push("    \\midrule");
  lines.push(...bodyLines);
  lines.push("    \\bottomrule");
  lines.push("  \\end{tabular}");
  if (options.useResizebox) {
    lines.push("  }");
  }
  lines.push(`\\end{${envName}}`);

  return {
    latex: lines.join("\n"),
    packages,
    rankedRows,
  };
}
