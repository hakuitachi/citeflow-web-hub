import type { GuidePage } from "./guide-types";

export const TEXCLIP_GUIDES_V2: GuidePage[] = [
  {
    "slug": "fix-garbled-unicode-math-pasting-chatgpt-formulas-word-windows-mac",
    "category": "texclip",
    "title": "How to Fix Garbled Unicode Math When Pasting ChatGPT Formulas Into Microsoft Word on Windows and Mac",
    "shortTitle": "Fix Garbled ChatGPT Math in Word (Win/Mac)",
    "metaDescription": "Stop Microsoft Word on Windows and macOS from turning copied ChatGPT equations into broken boxes, raw backslashes, or italic gibberish—convert to native OMML instead.",
    "directAnswer": "When you copy a ChatGPT reply directly into Microsoft Word on Windows or macOS, Word receives KaTeX HTML spans mixed with raw LaTeX delimiters (\\[...\\] and \\(...\\)), producing garbled Unicode fractions, stacked subscripts, or missing symbols. Paste the Markdown into a browser-local LaTeX-to-OMML converter or use TeXClip to export a native .docx file (or MathML clipboard) where every formula opens as an editable Word Equation.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Use ChatGPT's 'Copy' button instead of mouse-highlighting",
        "detail": "Highlighting rendered KaTeX formulas copies hidden duplicate accessibility text (causing every formula to paste twice). Always click the message's Copy icon to get clean Markdown + LaTeX."
      },
      {
        "title": "Convert LaTeX delimiters to MathML or native Word OMML",
        "detail": "Paste the copied Markdown into the free CiteFlow AI LaTeX & Word Cleaner to normalize \\(...\\) and \\[...\\] and generate native Word equation markup."
      },
      {
        "title": "Use 'Copy for Word' or download a native .docx",
        "detail": "On both Windows Word (Office 365/2021) and macOS Word, opening the generated .docx guarantees crisp Cambria Math OMML equations with zero font substitution."
      },
      {
        "title": "Double-click any equation in Word to confirm editability",
        "detail": "Verify that clicking the formula opens Word's 'Equation' ribbon rather than selecting a static image or plain text box."
      }
    ],
    "beforeLabel": "Garbled result from highlighting & pasting ChatGPT into Word",
    "beforeSnippet": "The posterior mean is μn=Σn(Σ0−1μ0+1σ2X⊤y)\\mu_n = \\Sigma_n (\\Sigma_0^{-1}\\mu_0 + \\frac{1}{\\sigma^2} X^\\top y)\n\\[ \\mathcal{L}(\\theta) = -\\sum_{i=1}^N y_i \\log \\hat{y}_i \\]",
    "afterLabel": "Clean native Word OMML (.docx) via CiteFlow / TeXClip",
    "afterSnippet": "The posterior mean is [Editable Word Equation: μ_n = Σ_n (Σ_0⁻¹ μ_0 + (1/σ²) Xᵀ y)]\n[Editable Display Word Equation: ℒ(θ) = -∑_{i=1}^{N} y_i log ŷ_i]",
    "faqs": [
      {
        "question": "Why does every ChatGPT equation paste twice in Microsoft Word?",
        "answer": "ChatGPT renders equations with KaTeX, which puts both a visual HTML layer and a hidden MathML accessibility layer in the DOM. Selecting text with your mouse copies both layers."
      },
      {
        "question": "Does Microsoft Word for Mac support pasting MathML from the clipboard?",
        "answer": "Word for Mac sometimes strips clipboard MathML depending on the macOS build. Exporting a native .docx with embedded OMML XML works identically on both Windows and macOS Word."
      },
      {
        "question": "Can TeXClip export an entire ChatGPT conversation to Word in one click?",
        "answer": "Yes. TeXClip runs locally inside your browser and exports single messages (free) or full multi-turn threads (Pro $15 lifetime) directly to .docx with native Word equations."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Convert ChatGPT Math to Native Word .docx",
    "extensionKey": "texclip"
  },
  {
    "slug": "export-claude-math-derivations-align-equations-to-word-docx",
    "category": "texclip",
    "title": "How to Export Claude Mathematical Derivations and Aligned Equations (\\begin{align}) to Word .docx Cleanly",
    "shortTitle": "Export Claude \\begin{align} Proofs to Word",
    "metaDescription": "Convert multi-line Claude derivations using \\begin{align}, \\begin{aligned}, and &= alignment markers into clean, editable Microsoft Word equations.",
    "directAnswer": "Claude frequently outputs multi-step mathematical proofs wrapped in \\begin{align*}...\\end{align*} with '&=' alignment markers and '\\\\' line breaks, which Microsoft Word's built-in LaTeX input fails to parse when pasted raw. Convert the derivation through a local LaTeX-to-OMML exporter that splits aligned rows into structured Word equation arrays so every step stays aligned at the equals sign and remains editable.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Copy the raw Markdown from Claude's message or Artifact",
        "detail": "Click the copy button on the Claude response or Artifact panel so all \\begin{align*} blocks and \\\\ line breaks stay intact."
      },
      {
        "title": "Normalize align* and aligned environments",
        "detail": "Paste the text into the AI LaTeX & Word Cleaner. It previews every multi-line derivation live with KaTeX before generating Word-compatible output."
      },
      {
        "title": "Export to .docx or clean Overleaf .tex",
        "detail": "Download the .docx for Word/co-author review, or export clean .tex with amsmath packages pre-configured for Overleaf."
      },
      {
        "title": "Check equation numbering and spacing in Word",
        "detail": "For numbered thesis derivations, apply Word's right-aligned tab stop or keep the exported display equation blocks centered."
      }
    ],
    "beforeLabel": "Raw Claude multi-line derivation (breaks when pasted into Word)",
    "beforeSnippet": "$$\n\\begin{align*}\n\\nabla_\\theta J(\\theta) &= \\mathbb{E}_{\\tau \\sim \\pi_\\theta} \\left[ \\sum_{t=0}^{T} \\nabla_\\theta \\log \\pi_\\theta(a_t | s_t) R(\\tau) \\right] \\\\\n&\\approx \\frac{1}{N} \\sum_{i=1}^{N} \\sum_{t=0}^{T} \\nabla_\\theta \\log \\pi_\\theta(a_{i,t} | s_{i,t}) \\hat{A}_{i,t}\n\\end{align*}\n$$",
    "afterLabel": "Structured Word OMML equation array (.docx)",
    "afterSnippet": "[Editable Word Equation Array — aligned at = and ≈]\n  ∇_θ J(θ) = E_{τ ~ π_θ} [ ∑_{t=0}^{T} ∇_θ log π_θ(a_t | s_t) R(τ) ]\n           ≈ (1/N) ∑_{i=1}^{N} ∑_{t=0}^{T} ∇_θ log π_θ(a_{i,t} | s_{i,t}) Â_{i,t}",
    "faqs": [
      {
        "question": "Why does Word reject \\begin{align*} inside its Alt+= equation box?",
        "answer": "Word's built-in UnicodeMath/LaTeX box supports a subset of inline LaTeX and does not implement full amsmath environments like align* or split."
      },
      {
        "question": "Does TeXClip also preserve Claude Artifact tables alongside equations?",
        "answer": "Yes. TeXClip converts both Markdown tables and aligned equations in the same pass into native Word tables and OMML equations."
      },
      {
        "question": "Is my Claude research derivation sent to any external server?",
        "answer": "No. Both the CiteFlow Web Cleaner and the TeXClip extension perform 100% of parsing and .docx packaging locally inside your browser."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Export Claude Derivations to .docx",
    "extensionKey": "texclip"
  },
  {
    "slug": "clean-perplexity-inline-citations-export-obsidian-latex",
    "category": "texclip",
    "title": "How to Clean Perplexity Inline [1][2] Citations When Exporting Research Notes to Obsidian or LaTeX",
    "shortTitle": "Clean Perplexity [1][2] Citations for Obsidian",
    "metaDescription": "Convert messy Perplexity inline [1][2] footnote markers and source lists into clean Obsidian Markdown footnotes or LaTeX \\cite{} placeholders automatically.",
    "directAnswer": "Copying a Perplexity research answer pastes raw inline brackets like [1][2][5] that break Obsidian wikilinks, collide with LaTeX optional arguments, and lose their URLs unless mapped back to the Sources section. Normalize Perplexity output by converting [1][2] into Obsidian Markdown footnotes ([^1][^2]) with a clean reference block, or into LaTeX \\cite{src1,src2} stubs ready for BibTeX verification.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Copy the Perplexity answer using its Markdown copy button",
        "detail": "Perplexity's built-in copy icon preserves both the inline [n] numbers and the numbered URL list at the bottom of the response."
      },
      {
        "title": "Transform [1][2] into Obsidian footnotes or LaTeX citations",
        "detail": "Paste the note into the AI LaTeX & Markdown Cleaner to normalize equations ($...$ / $$...$$) and clean stray inline citation clusters."
      },
      {
        "title": "Verify scholarly URLs before citing in a paper",
        "detail": "Extract DOIs from Perplexity's source list and run them through the BibTeX Retraction Auditor so every cited paper has verified Crossref metadata."
      },
      {
        "title": "Export directly to Obsidian .md or Overleaf .tex",
        "detail": "Download the cleaned .md note into your Obsidian vault or copy the sanitized LaTeX section straight into Overleaf."
      }
    ],
    "beforeLabel": "Raw Perplexity output with colliding [1][2] markers",
    "beforeSnippet": "Solid-state electrolytes achieve ionic conductivity above \\(10^{-3}\\text{ S/cm}\\)[1][3], while sulfide interfaces remain sensitive to moisture[2].\n\nSources:\n[1] https://doi.org/10.1038/s41563-024-01812-w\n[2] https://arxiv.org/abs/2404.09102",
    "afterLabel": "Clean Obsidian Markdown (with normalized MathJax & footnotes)",
    "afterSnippet": "Solid-state electrolytes achieve ionic conductivity above $10^{-3}\\text{ S/cm}$[^1][^3], while sulfide interfaces remain sensitive to moisture[^2].\n\n[^1]: https://doi.org/10.1038/s41563-024-01812-w\n[^2]: https://arxiv.org/abs/2404.09102",
    "faqs": [
      {
        "question": "Why do Perplexity's [1] brackets cause errors in LaTeX?",
        "answer": "In LaTeX, square brackets immediately after a macro or line break (\\\\[1]) are parsed as an optional spacing argument rather than a citation number, causing compilation errors."
      },
      {
        "question": "Can TeXClip export Perplexity threads directly from perplexity.ai?",
        "answer": "Yes. TeXClip supports ChatGPT, Claude, and Perplexity natively inside the browser with 1-click Obsidian .md, LaTeX .tex, and Word .docx export."
      },
      {
        "question": "How do I turn Perplexity URLs into real BibTeX?",
        "answer": "Copy any DOIs from Perplexity's source list into the CiteFlow BibTeX Auditor to pull verified Crossref/OpenAlex BibTeX records offline."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Clean Perplexity Notes for Obsidian & LaTeX",
    "extensionKey": "texclip"
  },
  {
    "slug": "fix-chatgpt-bracket-paren-latex-delimiters-obsidian-mathjax",
    "category": "texclip",
    "title": "How to Fix ChatGPT \\[ ... \\] and \\( ... \\) Delimiters Not Rendering in Obsidian MathJax",
    "shortTitle": "Fix ChatGPT \\[ \\] Delimiters in Obsidian",
    "metaDescription": "Convert ChatGPT's \\(...\\) and \\[...\\] LaTeX delimiters to Obsidian-compatible $...$ and $$...$$ syntax without breaking currency dollar signs or code blocks.",
    "directAnswer": "Obsidian's built-in MathJax renderer only recognizes dollar-sign delimiters ($...$ for inline math and $$...$$ for display math), whereas ChatGPT outputs standard LaTeX \\(...\\) and \\[...\\] delimiters. Convert \\( ... \\) to $...$ (trimming inner spaces) and \\[ ... \\] to $$...$$ while skipping fenced code blocks so your equations render instantly in Obsidian.",
    "readTime": "3 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Avoid naive global Find & Replace on backslashes",
        "detail": "A blind regex replacement will corrupt Python regexes, Bash scripts, and JSON snippets inside fenced code blocks (triple-backtick fences)."
      },
      {
        "title": "Trim spaces immediately inside inline $...$ delimiters",
        "detail": "Obsidian fails to render '$ x + y $' if there is whitespace right after the opening '$' or before the closing '$'. Normalize to '$x + y$'."
      },
      {
        "title": "Put display $$...$$ blocks on their own lines",
        "detail": "Convert \\[ ... \\] into clean multi-line $$ ... $$ blocks with blank lines around them so Obsidian renders them as centered display math."
      },
      {
        "title": "Use a code-block-aware local converter",
        "detail": "Paste your ChatGPT reply into the CiteFlow AI LaTeX Cleaner and click 'Export Obsidian .md' for instant, code-safe delimiter conversion."
      }
    ],
    "beforeLabel": "ChatGPT Markdown (renders as raw text in Obsidian)",
    "beforeSnippet": "For a matrix \\( A \\in \\mathbb{R}^{m \\times n} \\), the singular value decomposition is:\n\\[\nA = U \\Sigma V^\\top\n\\]",
    "afterLabel": "Obsidian MathJax-ready Markdown",
    "afterSnippet": "For a matrix $A \\in \\mathbb{R}^{m \\times n}$, the singular value decomposition is:\n\n$$\nA = U \\Sigma V^\\top\n$$",
    "faqs": [
      {
        "question": "Why didn't my converted $ x^2 $ render in Obsidian?",
        "answer": "Obsidian's Markdown parser follows Pandoc-style math rules: inline math cannot have a space immediately after the opening '$' or before the closing '$'. Remove those spaces so it reads $x^2$."
      },
      {
        "question": "Will converting delimiters break dollar signs like '$15' in prose?",
        "answer": "No—when you only convert explicit \\(...\\) and \\[...\\] pairs, regular currency amounts like $15 remain untouched."
      },
      {
        "question": "Can TeXClip copy Obsidian-formatted Markdown in one click on ChatGPT?",
        "answer": "Yes. TeXClip adds a 1-click Obsidian Markdown copy button directly to ChatGPT, Claude, and Perplexity messages."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Fix Obsidian Math Delimiters Instantly",
    "extensionKey": "texclip"
  },
  {
    "slug": "convert-chatgpt-claude-math-comparison-tables-latex-booktabs",
    "category": "texclip",
    "title": "How to Convert ChatGPT and Claude Comparison Tables With Math Symbols Into LaTeX booktabs Without Alignment Errors",
    "shortTitle": "Convert AI Math Tables to LaTeX booktabs",
    "metaDescription": "Turn Markdown benchmark tables from ChatGPT and Claude containing ±, %, O(n log n), and bold winners into publication-grade LaTeX booktabs tables.",
    "directAnswer": "AI-generated Markdown comparison tables break LaTeX when copied raw because pipes ('|'), unescaped '%' signs, Unicode '±' symbols, and inline math delimiters cause 'Extra alignment tab' or 'Missing $ inserted' errors. Convert Markdown tables into \\usepackage{booktabs} syntax (\\toprule, \\midrule, \\bottomrule), escape '%' to '\\%', wrap math tokens in $...$, and replace '±' with '$\\pm$'.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Keep the Markdown pipe table intact from ChatGPT or Claude",
        "detail": "Copy the raw Markdown message so column boundaries and header separator rows (|---|---|) are preserved accurately."
      },
      {
        "title": "Escape LaTeX special characters inside table cells",
        "detail": "Convert '%' to '\\%', '_' in model names like 'ResNet_50' to '\\_', and '±' to '$\\pm$' so Overleaf compiles without errors."
      },
      {
        "title": "Use booktabs rules instead of vertical lines",
        "detail": "IEEE, NeurIPS, ICML, and Nature style guides forbid vertical grid lines. Use \\toprule, \\midrule, and \\bottomrule from \\usepackage{booktabs}."
      },
      {
        "title": "Verify column count and alignment specifiers",
        "detail": "Left-align text columns (l) and right-align or center numeric metric columns (r/c) so decimal places scan cleanly."
      }
    ],
    "beforeLabel": "ChatGPT Markdown benchmark table",
    "beforeSnippet": "| Model | Complexity | Accuracy (%) | Latency |\n|---|---|---|---|\n| Baseline_v1 | O(n^2) | 88.4 ± 0.3% | 42 ms |\n| **Ours** | **O(n log n)** | **93.1 ± 0.2%** | **11 ms** |",
    "afterLabel": "Publication-ready LaTeX booktabs table",
    "afterSnippet": "\\begin{table}[t]\n\\centering\n\\begin{tabular}{lccc}\n\\toprule\nModel & Complexity & Accuracy (\\%) & Latency \\\\\n\\midrule\nBaseline\\_v1 & $O(n^2)$ & $88.4 \\pm 0.3\\%$ & 42 ms \\\\\n\\textbf{Ours} & $\\mathbf{O(n \\log n)}$ & $\\mathbf{93.1 \\pm 0.2\\%}$ & \\textbf{11 ms} \\\\\n\\bottomrule\n\\end{tabular}\n\\end{table}",
    "faqs": [
      {
        "question": "Why does Overleaf throw 'Extra alignment tab has been changed to \\cr'?",
        "answer": "That error occurs when a table row contains more '&' characters than columns declared in \\begin{tabular}{...}—usually caused by an unescaped '&' inside a cell label."
      },
      {
        "question": "Which LaTeX packages do I need for booktabs tables?",
        "answer": "Add \\usepackage{booktabs} to your preamble. For wide two-column IEEE or NeurIPS tables, wrap the tabular inside \\resizebox{\\linewidth}{!}{...} or use \\begin{table*}."
      },
      {
        "question": "Does CiteFlow convert Markdown tables to booktabs automatically?",
        "answer": "Yes. Paste any ChatGPT or Claude reply containing Markdown tables into the AI LaTeX Cleaner and switch to the LaTeX (.tex) output tab."
      }
    ],
    "toolPath": "/tools/csv-to-latex-booktabs",
    "toolLabel": "Open CSV & Markdown to LaTeX Booktabs Generator",
    "extensionKey": "texclip"
  },
  {
    "slug": "export-chatgpt-deep-research-threads-to-docx-editable-equations",
    "category": "texclip",
    "title": "How to Export Multi-Turn ChatGPT Deep Research Threads Into a Single Clean .docx Report With Editable Equations",
    "shortTitle": "Export ChatGPT Deep Research to .docx",
    "metaDescription": "Turn long multi-turn ChatGPT Deep Research reports with headings, tables, citations, and LaTeX math into one clean Microsoft Word .docx file locally.",
    "directAnswer": "ChatGPT's native Share or Print-to-PDF export flattens long Deep Research reports into uneditable pages that break across tables and equations. To build a clean, co-author-ready Microsoft Word report, export the full conversation locally with TeXClip (or paste the Markdown sections into the CiteFlow Cleaner) so every heading, Markdown table, citation, and LaTeX equation converts into native Word styles and editable OMML math.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Avoid browser Print-to-PDF or screenshot extensions",
        "detail": "Printing the webpage clips wide tables, embeds ChatGPT UI buttons, and turns every equation into non-editable vector fragments."
      },
      {
        "title": "Capture the full multi-turn thread in one pass",
        "detail": "With TeXClip Pro ($15 lifetime), click 'Export Full Thread -> .docx' directly on the ChatGPT Deep Research page to package all turns into one structured Word document."
      },
      {
        "title": "Or use the free web cleaner for individual sections",
        "detail": "Click ChatGPT's Copy button on the Deep Research report, paste into the CiteFlow AI LaTeX & Word Cleaner, and click 'Download .docx'."
      },
      {
        "title": "Review Word Heading hierarchy and equations",
        "detail": "Open the .docx in Microsoft Word or LibreOffice Writer—H1/H2/H3 headings map to Word's Navigation Pane and every formula is native Cambria Math OMML."
      }
    ],
    "beforeLabel": "What breaks with browser Print / Copy-Paste",
    "beforeSnippet": "- Broken page splits mid-table\n- Duplicate KaTeX accessibility text on every formula\n- Raw \\[ ... \\] delimiters in Word\n- \"ChatGPT can make mistakes\" footer & \"Copy code\" UI chrome",
    "afterLabel": "Clean native .docx report from TeXClip / CiteFlow",
    "afterSnippet": "- Native Word Heading 1 / 2 / 3 styles (auto Table of Contents ready)\n- Native editable OMML equations (no screenshots)\n- Clean Word tables with shaded header rows\n- 100% browser-local generation — zero cloud upload",
    "faqs": [
      {
        "question": "Does the exported .docx work in both Microsoft Word and Google Docs?",
        "answer": "Yes. The .docx uses standard OOXML packaging and OMML equations, opening cleanly in Microsoft Word (Windows/Mac), Word Online, and LibreOffice Writer."
      },
      {
        "question": "Can I strip my own messy follow-up prompts and keep only the final report?",
        "answer": "Yes. TeXClip lets you export either the full Q&A thread or assistant-only responses so your .docx reads like a polished research memo."
      },
      {
        "question": "Is there a page limit on local .docx export?",
        "answer": "No. Because the .docx ZIP archive is assembled in your browser's memory, even 20-page Deep Research reports export in under a second."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Export Deep Research Markdown to .docx",
    "extensionKey": "texclip"
  },
  {
    "slug": "remove-copy-code-artifacts-broken-line-breaks-ai-chat-latex-listings",
    "category": "texclip",
    "title": "How to Remove 'Copy code' UI Artifacts and Broken Line Breaks When Exporting AI Chat Code Blocks to LaTeX listings",
    "shortTitle": "Clean AI Code Blocks for LaTeX listings",
    "metaDescription": "Strip 'python Copy code' UI chrome and convert ChatGPT/Claude fenced code blocks cleanly into LaTeX lstlisting or minted environments.",
    "directAnswer": "Selecting and copying AI chat replies by hand injects UI labels like 'python / Copy code' or 'bash / Edit' into your code blocks and collapses indentation. Export from the clean Markdown AST (using the message Copy button or TeXClip) and map fenced Python code blocks directly into \\begin{lstlisting}[language=Python] with breaklines=true so Overleaf renders crisp, wrapped code without UI artifacts.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Strip UI chrome by copying raw Markdown",
        "detail": "Never drag-select over ChatGPT or Claude code cards. Use the response Copy button or TeXClip's DOM parser, which ignores UI toolbar elements."
      },
      {
        "title": "Map Markdown fence languages to LaTeX listings",
        "detail": "Convert fenced python blocks to \\begin{lstlisting}[language=Python] and cpp blocks to \\begin{lstlisting}[language=C++]."
      },
      {
        "title": "Enable automatic line wrapping in your preamble",
        "detail": "Add \\lstset{basicstyle=\\ttfamily\\small, breaklines=true, columns=fullflexible} so long lines never overflow IEEE or ACM two-column margins."
      },
      {
        "title": "Replace Unicode symbols inside code comments",
        "detail": "Classic listings throws errors on UTF-8 arrows (→) or Greek letters inside comments; convert them to ASCII (->) or add literate mappings."
      }
    ],
    "beforeLabel": "Dirty copy-paste with UI chrome & overflow",
    "beforeSnippet": "python\nCopy code\ndef attention(Q, K, V):\n    # Compute scaled dot-product → softmax(QKᵀ / √d)V\n    return softmax((Q @ K.T) / math.sqrt(Q.shape[-1])) @ V",
    "afterLabel": "Clean Overleaf lstlisting block",
    "afterSnippet": "\\begin{lstlisting}[language=Python, breaklines=true]\ndef attention(Q, K, V):\n    # Compute scaled dot-product -> softmax(Q K^T / sqrt(d)) V\n    return softmax((Q @ K.T) / math.sqrt(Q.shape[-1])) @ V\n\\end{lstlisting}",
    "faqs": [
      {
        "question": "Should I use listings or minted in Overleaf?",
        "answer": "Use listings for IEEE, Springer, and arXiv submissions because minted requires -shell-escape, which many publisher build pipelines disallow."
      },
      {
        "question": "Why does listings fail on UTF-8 characters inside Python comments?",
        "answer": "The listings package was written for 8-bit encodings and chokes on multi-byte UTF-8 characters like '→' or '—'. Replace them with ASCII or use listingsutf8."
      },
      {
        "question": "Does CiteFlow strip UI artifacts automatically when exporting .tex?",
        "answer": "Yes. Both the free web cleaner and TeXClip convert fenced code blocks directly into clean LaTeX environments without any 'Copy code' text."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Convert AI Code & Math to Clean .tex",
    "extensionKey": "texclip"
  },
  {
    "slug": "convert-ai-matrices-integrals-cases-piecewise-native-word-omml",
    "category": "texclip",
    "title": "How to Convert AI-Generated Matrices, Integrals, and Piecewise Functions (\\begin{cases}) to Native Word OMML",
    "shortTitle": "Convert Matrices & \\begin{cases} to Word OMML",
    "metaDescription": "Turn ChatGPT and Claude LaTeX matrices (bmatrix/pmatrix), definite integrals, and piecewise \\begin{cases} functions into editable Microsoft Word equations.",
    "directAnswer": "Complex LaTeX constructs like \\begin{bmatrix}, \\begin{pmatrix}, \\int_{0}^{\\infty}, and piecewise \\begin{cases} break badly when pasted as plain text into Microsoft Word. Convert them through a dedicated LaTeX-to-OMML pipeline that maps matrices to <m:m>, integrals to <m:nary>, and piecewise functions to left-braced <m:d> delimiters containing an aligned equation array inside a native .docx.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Verify valid LaTeX matrix and cases syntax",
        "detail": "Ensure every \\begin{bmatrix} or \\begin{cases} has a matching \\end{...} and uses '\\\\' for row breaks and '&' for column alignment."
      },
      {
        "title": "Preview in KaTeX before exporting to Word",
        "detail": "Paste the AI output into the CiteFlow AI LaTeX & Word Cleaner to confirm matrices, integral limits, and piecewise braces render with zero syntax errors."
      },
      {
        "title": "Download the native .docx with OMML XML",
        "detail": "The browser-local converter generates real Office Math Markup Language (<m:oMath>) nodes rather than rasterized PNG images."
      },
      {
        "title": "Edit any matrix entry directly inside Microsoft Word",
        "detail": "Click any cell inside the exported Word matrix to adjust coefficients, add rows, or change font size seamlessly."
      }
    ],
    "beforeLabel": "ChatGPT LaTeX piecewise function & matrix",
    "beforeSnippet": "$$\nf(x) = \\begin{cases}\n\\int_0^x e^{-t^2}\\,dt, & x \\ge 0 \\\\\n0, & x < 0\n\\end{cases},\n\\quad\nH = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}\n$$",
    "afterLabel": "Native Word OMML structure inside .docx",
    "afterSnippet": "[Editable Word Equation]\n  • <m:d> left curly brace '{' wrapping 2-row <m:eqArr>\n  • <m:nary> definite integral ∫ from 0 to x of e^(-t²) dt\n  • <m:d> square brackets '[' ']' wrapping 2x2 <m:m> matrix",
    "faqs": [
      {
        "question": "Why do my pasted matrices lose their square brackets in Word?",
        "answer": "Plain-text paste strips LaTeX environment wrappers like \\begin{bmatrix}, leaving only raw '&' and '\\\\' tokens. Exporting via OMML wraps the matrix in a native <m:d> bracket delimiter."
      },
      {
        "question": "Can I resize exported Word OMML equations without blurriness?",
        "answer": "Yes. Because OMML is native vector math rendered by Word's Cambria Math engine, it scales cleanly at any font size or print DPI."
      },
      {
        "question": "Does the free web cleaner support \\begin{cases} and \\begin{bmatrix}?",
        "answer": "Yes—you can test matrices, integrals, sums, and piecewise functions right now in the free browser-local AI LaTeX & Word Cleaner."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Test Matrix & Piecewise Export to .docx",
    "extensionKey": "texclip"
  },
  {
    "slug": "export-gemini-chatgpt-claude-stem-homework-lab-notes-overleaf",
    "category": "texclip",
    "title": "How to Export Gemini, ChatGPT, and Claude STEM Homework and Lab Notes to Overleaf Without Compilation Errors",
    "shortTitle": "Export AI STEM Lab Notes to Overleaf Cleanly",
    "metaDescription": "Turn AI-assisted math, physics, and engineering lab notes from Gemini, ChatGPT, or Claude into a zero-error Overleaf .tex document in seconds.",
    "directAnswer": "Copying AI-generated STEM notes directly into Overleaf triggers dozens of compilation errors—from Markdown **bold** and ### headings to unescaped %, _, and missing amsmath/amssymb packages. Run the Markdown through a browser-local LaTeX cleaner that converts headings to \\section{}, bold/italic to \\textbf{}/\\emph{}, tables to booktabs, and wraps the output in a ready-to-compile Overleaf preamble.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Copy the Markdown output from Gemini, ChatGPT, or Claude",
        "detail": "Use each platform's Copy icon so equations, bullet lists, and tables stay in structured Markdown."
      },
      {
        "title": "Convert Markdown syntax to clean LaTeX macros",
        "detail": "Paste into the CiteFlow AI LaTeX Cleaner to convert ## headings, **bold**, bullet lists, code blocks, and Markdown tables into valid LaTeX automatically."
      },
      {
        "title": "Include the required STEM preamble packages",
        "detail": "Ensure \\usepackage{amsmath, amssymb, booktabs, graphicx} is present in main.tex so symbols like \\mathbb{R}, \\mathcal{L}, and \\toprule compile cleanly."
      },
      {
        "title": "Download .tex and upload or paste into Overleaf",
        "detail": "Click 'Download .tex' and compile in Overleaf—zero stray Markdown asterisks or broken math delimiters."
      }
    ],
    "beforeLabel": "Raw AI STEM lab note (fails in Overleaf)",
    "beforeSnippet": "### Step 1: Error Propagation\nUsing **partial derivatives**, the uncertainty for \\( R = V / I \\) is 2.5% when \\( \\Delta V = 0.05 \\):\n- Relative error: \\( \\delta R / R = \\sqrt{(\\delta V/V)^2 + (\\delta I/I)^2} \\)",
    "afterLabel": "Zero-error Overleaf .tex output",
    "afterSnippet": "\\subsubsection*{Step 1: Error Propagation}\nUsing \\textbf{partial derivatives}, the uncertainty for $R = V / I$ is 2.5\\% when $\\Delta V = 0.05$:\n\\begin{itemize}\n  \\item Relative error: $\\delta R / R = \\sqrt{(\\delta V/V)^2 + (\\delta I/I)^2}$\n\\end{itemize}",
    "faqs": [
      {
        "question": "Why does Overleaf throw 'Missing $ inserted' on my AI lab notes?",
        "answer": "Usually because an unescaped underscore '_' appeared outside math mode (for example in a variable name like v_max or file name lab_01.csv). Escaping it to v\\_max or wrapping $v_{\\max}$ fixes it immediately."
      },
      {
        "question": "Does this workflow work for Gemini and DeepSeek outputs too?",
        "answer": "Yes. Any AI assistant that outputs Markdown + LaTeX (ChatGPT, Claude, Perplexity, Gemini, DeepSeek) cleans cleanly in the CiteFlow Web Cleaner."
      },
      {
        "question": "Can I export the same lab notes to both Overleaf (.tex) and Word (.docx)?",
        "answer": "Yes. One paste in the AI LaTeX Cleaner lets you download .docx, .tex, and Obsidian .md simultaneously."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Convert AI STEM Notes to Overleaf .tex",
    "extensionKey": "texclip"
  },
  {
    "slug": "browser-local-ai-chat-export-vs-cloud-converter-extensions-privacy",
    "category": "texclip",
    "title": "Keeping Unpublished Research Prompts Private: Browser-Local AI Chat Export vs. Cloud Converter Extensions",
    "shortTitle": "Local vs. Cloud AI Chat Export Privacy",
    "metaDescription": "Compare 100% browser-local AI chat exporters (zero server upload) against cloud-hosted Word/PDF converter extensions for confidential academic and R&D prompts.",
    "directAnswer": "Many popular 'ChatGPT to Word/PDF' extensions send your entire conversation—including unpublished hypotheses, clinical notes, or proprietary code—to a remote backend server running Pandoc or headless Chrome. A 100% browser-local exporter like TeXClip parses the DOM and builds the .docx/.tex/.md file entirely in client-side JavaScript, making zero network requests with your research text.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Inspect extension host_permissions before installing",
        "detail": "Check whether an extension requests broad <all_urls> access or sends POST requests to a third-party converter domain in Chrome DevTools -> Network."
      },
      {
        "title": "Prefer pure client-side OOXML / LaTeX generation",
        "detail": "Modern browsers can generate valid .docx ZIP packages with native OMML equations in milliseconds using pure JavaScript—no remote Pandoc server is required."
      },
      {
        "title": "Verify zero payload transmission in DevTools",
        "detail": "Open DevTools -> Network, click Export in TeXClip or CiteFlow Web Cleaner, and confirm zero outbound requests carry your prompt or equation text."
      },
      {
        "title": "Keep licensing decoupled from document content",
        "detail": "TeXClip Pro only checks your Creem License Key during one-time activation; your conversations and exported files never touch any server."
      }
    ],
    "beforeLabel": "Cloud converter extension architecture (privacy risk)",
    "beforeSnippet": "Browser DOM -> POST https://api.third-party-converter.example/convert\n  Body: { full_chat_markdown, unpublished_equations, code_snippets }\n  Risk: Server logs, third-party retention, NDA / IRB conflict",
    "afterLabel": "Browser-local architecture (TeXClip & CiteFlow)",
    "afterSnippet": "Browser DOM -> Local JS AST Parser -> Local OMML/OOXML Builder -> Local Blob Download (.docx/.tex/.md)\n  Outbound document network calls: 0 bytes\n  Works offline once loaded.",
    "faqs": [
      {
        "question": "How can I verify that CiteFlow and TeXClip truly run 100% locally?",
        "answer": "Load the AI LaTeX & Word Cleaner, turn on Airplane Mode (or DevTools Offline mode), paste your equations, and click Download .docx—it still generates the complete Word file instantly."
      },
      {
        "question": "Does TeXClip require an account or OAuth login?",
        "answer": "No. The free tier requires zero login, and TeXClip Pro ($15 one-time) activates with a simple Creem License Key stored locally in your browser."
      },
      {
        "question": "Why do academic labs and R&D teams prohibit cloud export extensions?",
        "answer": "Sending unpublished manuscripts, grant ideas, or proprietary algorithms to unvetted third-party converter APIs can violate institutional IP policies, sponsor NDAs, or IRB data handling rules."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Try 100% Offline AI-to-Word Cleaner",
    "extensionKey": "texclip"
  }
];
