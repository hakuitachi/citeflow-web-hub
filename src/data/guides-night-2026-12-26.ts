import type { GuidePage } from "./guide-types";

/** Night push 2026-12-26 (Asia/Shanghai): append-only guide pages. */
export const NIGHT_PUSH_GUIDES: GuidePage[] = [
  {
    "slug": "export-excel-csv-tables-to-latex-booktabs-overleaf",
    "category": "texclip",
    "title": "How to Convert Excel and Google Sheets Tables to LaTeX Booktabs for Overleaf",
    "shortTitle": "Excel / Sheets CSV to LaTeX Booktabs",
    "metaDescription": "Export Excel or Google Sheets benchmark tables as CSV or TSV, then generate camera-ready LaTeX booktabs with siunitx columns for IEEE, NeurIPS, and Overleaf—without retyping ampersands.",
    "directAnswer": "Save the Excel or Google Sheets range as CSV (or copy it so the clipboard keeps tab-separated values), paste into the free CiteFlow CSV & Markdown to LaTeX Booktabs generator, choose a venue preset such as IEEE or NeurIPS, toggle Max/Min bolding per numeric column, then copy the generated booktabs tabular into Overleaf. Keep booktabs and siunitx in your preamble; do not rebuild the table by hand.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Export a clean rectangular range from Excel or Google Sheets",
        "detail": "Select only the header row plus data rows. Remove merged cells, sparklines, and blank spacer columns. In Excel use File → Save As → CSV UTF-8; in Google Sheets use File → Download → Comma-separated values (.csv). For a quick path, copy the range and paste—the tool also accepts tab-separated Sheets/Excel clipboard text."
      },
      {
        "title": "Paste into the free CSV to LaTeX Booktabs generator",
        "detail": "Open the CiteFlow CSV, Excel & Markdown to LaTeX Booktabs tool. Paste the CSV/TSV. Confirm the detector shows the expected row and column counts before generating code."
      },
      {
        "title": "Pick a venue preset and bold/underline rules",
        "detail": "Use the NeurIPS, IEEE (table*), or ICML/ICLR preset when you want caption and float defaults that match common templates. Click numeric column chips to bold the best value (Max ↑ or Min ↓) and optionally underline the second-best value. Enable siunitx S-columns when you need aligned decimals."
      },
      {
        "title": "Copy the booktabs block into Overleaf and add packages",
        "detail": "Paste the generated \\\\begin{table}…\\\\end{table} (or table*) into your manuscript. Ensure the preamble includes \\\\usepackage{booktabs,siunitx} and, if you bold S-column values, \\\\sisetup{detect-weight,mode=text}. Compile once to confirm column counts match."
      },
      {
        "title": "Fix units, percent signs, and ± uncertainty before camera-ready",
        "detail": "Escape leftover % characters if any remain outside siunitx. Keep uncertainty text such as 76.4 ± 0.2 consistent across rows. Re-export from Sheets if you change source numbers—do not edit dozens of ampersands by hand."
      }
    ],
    "beforeLabel": "Excel / Sheets CSV export",
    "beforeSnippet": "Model,Top-1 Acc (%) ↑,Latency (ms) ↓,Params (M) ↓\nResNet-50,76.4 ± 0.2,4.2,25.6\nViT-B/16,81.8 ± 0.3,11.8,86.6\nProposed-Net,84.6 ± 0.1,5.1,24.1",
    "afterLabel": "Overleaf booktabs + siunitx tabular",
    "afterSnippet": "% \\usepackage{booktabs,siunitx}\n\\begin{table}[t]\n  \\centering\n  \\caption{Main benchmark on the validation split.}\n  \\label{tab:main-benchmark}\n  \\begin{tabular}{l c c c}\n    \\toprule\n    Model & Top-1 Acc & Latency & Params \\\\\n    \\midrule\n    ResNet-50 & 76.4 & 4.2 & 25.6 \\\\\n    ViT-B/16 & 81.8 & 11.8 & 86.6 \\\\\n    Proposed-Net & 84.6 & 5.1 & 24.1 \\\\\n    \\bottomrule\n  \\end{tabular}\n\\end{table}",
    "faqs": [
      {
        "question": "Do I need the Excel2LaTeX add-in?",
        "answer": "No. Export CSV or copy the range, then convert in the browser. That avoids installing an Excel add-in and works the same on Google Sheets, LibreOffice, and macOS Numbers exports."
      },
      {
        "question": "Can Markdown tables from ChatGPT use the same tool?",
        "answer": "Yes. The generator accepts pipe-delimited Markdown tables as well as CSV/TSV, so benchmark tables from ChatGPT, Claude, or a lab notebook can follow the same booktabs path."
      },
      {
        "question": "What packages must be in the Overleaf preamble?",
        "answer": "At minimum \\usepackage{booktabs}. Add siunitx when you enable S-columns for decimal alignment. IEEE journal templates usually already allow both packages; conference templates sometimes prefer table* for two-column layouts."
      },
      {
        "question": "Will this upload my spreadsheet to a server?",
        "answer": "The CiteFlow generator runs in your browser against the pasted text. Use it for ordinary benchmark tables; keep proprietary datasets offline if your lab policy forbids pasting them into any web UI."
      }
    ],
    "toolPath": "/tools/csv-to-latex-booktabs",
    "toolLabel": "Open free CSV / Excel to LaTeX Booktabs generator",
    "extensionKey": "texclip"
  },
  {
    "slug": "verify-orcid-bibtex-export-retractions-missing-dois",
    "category": "citeguard",
    "title": "How to Verify an ORCID BibTeX Export for Retractions and Missing DOIs",
    "shortTitle": "Verify ORCID BibTeX for Retractions",
    "metaDescription": "Export works from ORCID as BibTeX, then audit DOIs for retractions, corrections, and missing or invalid identifiers with Crossref and OpenAlex before you cite them in a manuscript.",
    "directAnswer": "From an ORCID record, export or copy the works you plan to cite as BibTeX. Paste the .bib into the free CiteFlow BibTeX & DOI Retraction Auditor, which checks public Crossref and OpenAlex data in the browser for retractions, corrections, and DOIs that do not resolve. Fix or remove flagged entries before the bibliography reaches Overleaf or a journal submission system.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Open the ORCID works list you intend to cite",
        "detail": "Use the public ORCID page or your own account works view. Prefer entries that already show a DOI. ORCID can contain conference abstracts, preprints, and incomplete metadata, so treat the export as a draft bibliography—not a submission-ready .bib."
      },
      {
        "title": "Export or copy BibTeX for the selected works",
        "detail": "Export BibTeX from ORCID when the UI offers it, or copy DOI/BibTeX from the work detail. If you only have DOIs, paste the DOI list into the auditor—the tool accepts BibTeX, DOIs, and arXiv IDs."
      },
      {
        "title": "Run the free BibTeX & DOI Retraction Auditor",
        "detail": "Paste into CiteFlow's BibTeX & DOI Retraction Auditor. It queries public Crossref and OpenAlex endpoints from your browser and flags retractions, correction notices, DOIs that return 404-style failures, and related integrity issues. Nothing is stored on a CiteFlow server."
      },
      {
        "title": "Resolve each flag before Overleaf",
        "detail": "Remove retracted items, replace them with valid successors when appropriate, and add missing DOIs from the publisher page. For preprints that later appeared in a journal, upgrade the entry to the published DOI instead of citing only the preprint identifier."
      },
      {
        "title": "Re-audit after edits, then compile the manuscript",
        "detail": "Paste the cleaned .bib once more to confirm flags are gone. Then compile in Overleaf or your local LaTeX build so citation keys still match \\cite{} commands."
      }
    ],
    "beforeLabel": "Raw ORCID-style BibTeX (risks hidden)",
    "beforeSnippet": "@article{example2020,\n  title = {Example Clinical Series},\n  author = {Example, A. and Sample, B.},\n  journal = {Example Journal},\n  year = {2020},\n  doi = {10.1000/example.retracted.doi}\n}",
    "afterLabel": "After auditor review",
    "afterSnippet": "% Retracted DOI removed or replaced after Crossref/OpenAlex check\n@article{example2021successor,\n  title = {Updated Clinical Series},\n  author = {Example, A. and Sample, B.},\n  journal = {Example Journal},\n  year = {2021},\n  doi = {10.1000/example.valid.doi}\n}",
    "faqs": [
      {
        "question": "Why not trust ORCID metadata alone?",
        "answer": "ORCID aggregates what authors and integrators deposit. Retraction notices and DOI corrections often appear first in Crossref or publisher records, so an ORCID export can still include a work that was later retracted or that never received a valid DOI."
      },
      {
        "question": "Does the auditor upload my bibliography?",
        "answer": "Lookups run in the browser against public Crossref and OpenAlex APIs. CiteFlow does not provide a server-side store for your .bib in this free tool flow."
      },
      {
        "question": "What if ORCID only has an ISBN or handle, not a DOI?",
        "answer": "Search the publisher page or Crossref for a DOI. If none exists, keep a complete non-DOI BibTeX entry and say so in your notes—do not invent a DOI."
      },
      {
        "question": "Can I combine this with an arXiv upgrade pass?",
        "answer": "Yes. After the retraction/DOI audit, run the free arXiv BibTeX upgrader on any remaining eprint entries so published journal details replace preprint-only citations when a journal version exists."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Open free BibTeX & DOI Retraction Auditor",
    "extensionKey": "citeguard"
  }
];
