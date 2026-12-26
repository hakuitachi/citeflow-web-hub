import type { GuidePage } from "./guide-types";
import { TEXCLIP_GUIDES_V2 } from "./guides-texclip-v2";

const TEXCLIP_GUIDES_V1: GuidePage[] = [
  {
    slug: "fix-broken-latex-equations-chatgpt-to-word",
    category: "texclip",
    title: "How to Fix Broken LaTeX Equations When Copying from ChatGPT to Word",
    shortTitle: "Fix ChatGPT LaTeX Equations in Word",
    metaDescription:
      "Stop pasting raw \\( \\) and \\[ \\] brackets into Microsoft Word. Convert ChatGPT equations into clean Word .docx and MathML locally in one click.",
    directAnswer:
      "ChatGPT copies equations as raw LaTeX wrapped in \\( ... \\) and \\[ ... \\] delimiters, which Microsoft Word pastes as literal text instead of formatted math. To fix this, paste the ChatGPT response into the free CiteFlow AI LaTeX & Word Cleaner to render KaTeX MathML for direct Word pasting or export a clean .docx file—or install TeXClip to export full ChatGPT threads in one click.",
    readTime: "4 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Copy the raw Markdown response from ChatGPT",
        detail: "Use ChatGPT's Copy button so the underlying LaTeX math and Markdown table structure stay intact.",
      },
      {
        title: "Paste into the CiteFlow AI LaTeX & Word Cleaner",
        detail: "The tool normalizes \\(...\\) and \\[...\\] delimiters instantly and renders live KaTeX preview + Word-compatible MathML.",
      },
      {
        title: "Click 'Copy Word-Ready MathML' or 'Download .docx'",
        detail: "Paste directly into Microsoft Word with equations and tables intact, or open the generated .docx file immediately.",
      },
    ],
    beforeLabel: "Raw ChatGPT copy-paste (breaks in Word)",
    beforeSnippet: `The attention score is computed as \\\( \\\frac{QK^T}{\\\sqrt{d_k}} \\\) where:
\\\[
\\\operatorname{Attention}(Q,K,V) = \\\operatorname{softmax}\\\left(\\\frac{QK^T}{\\\sqrt{d_k}}\\right)V
\\\]`,
    afterLabel: "Clean normalized math & Word-ready output",
    afterSnippet: `Inline MathML + Display Equation rendered cleanly for Microsoft Word (.docx)
and publication-ready LaTeX:
\\begin{equation}
  \\operatorname{Attention}(Q,K,V) = \\operatorname{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\right)V
\\end{equation}`,
    faqs: [
      {
        question: "Why does Word show literal backslashes when I paste from ChatGPT?",
        answer: "Microsoft Word's clipboard parser recognizes MathML and OMML equations, not raw Markdown LaTeX delimiters like \\( \\) or \\[ \\].",
      },
      {
        question: "Are the exported equations editable in Microsoft Word?",
        answer: "Yes. Pasting MathML into Word converts directly into native editable Word Equation objects (OMML) rather than blurry screenshots.",
      },
      {
        question: "How do I skip copy-pasting altogether?",
        answer: "Install the TeXClip browser extension to add a 1-click 'Export to Word .docx / LaTeX' button directly inside ChatGPT, Claude, and Perplexity.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Open Free AI LaTeX & Word Cleaner",
    extensionKey: "texclip",
  },
  {
    slug: "why-chatgpt-math-formulas-turn-into-raw-brackets-word",
    category: "texclip",
    title: "Why ChatGPT Math Formulas Turn Into Raw Brackets \\( \\) in Microsoft Word",
    shortTitle: "Why ChatGPT Math Turns Into Raw Brackets",
    metaDescription:
      "Understand why ChatGPT outputs \\( \\) and \\[ \\] LaTeX brackets and how to convert them into Word MathML or clean $ delimiters automatically.",
    directAnswer:
      "ChatGPT's Copy button places raw Markdown text onto your clipboard using LaTeX delimiters \\( ... \\) for inline math and \\[ ... \\] for display equations. Because Microsoft Word does not parse Markdown LaTeX on paste, those characters appear verbatim as ugly brackets. Converting the text through KaTeX MathML or TeXClip translates those brackets into native Word equations.",
    readTime: "3 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Recognize the delimiter mismatch",
        detail: "ChatGPT writes \\( x^2 \\) in plain text, whereas Word expects MathML XML on the HTML clipboard.",
      },
      {
        title: "Convert LaTeX to MathML locally",
        detail: "Paste the ChatGPT text into our free browser cleaner, which uses KaTeX to emit clean MathML alongside HTML tables.",
      },
      {
        title: "Paste into Word with Ctrl+V / Cmd+V",
        detail: "Word reads the MathML clipboard payload and turns every formula into a native editable equation.",
      },
    ],
    beforeLabel: "Raw clipboard text from ChatGPT",
    beforeSnippet: `Given drift \\\(\\\mu > 0\\\) and diffusion \\\(\\\sigma > 0\\\):
\\\[ X(t) = X(0) + \\\mu t + \\\sigma B(t) \\\]`,
    afterLabel: "Normalized delimiters & MathML payload",
    afterSnippet: `Given drift $\\mu > 0$ and diffusion $\\sigma > 0$:
$$
X(t) = X(0) + \\mu t + \\sigma B(t)
$$
(Word Clipboard: Native <math xmlns="http://www.w3.org/1998/Math/MathML">...)`,
    faqs: [
      {
        question: "Can I just tell ChatGPT to output Word equations?",
        answer: "No. ChatGPT can only output text/Markdown; it cannot write binary OMML or Word clipboard MIME types directly.",
      },
      {
        question: "Does highlighting text on the ChatGPT webpage work better than the Copy button?",
        answer: "Highlighting often copies duplicate hidden accessibility text (both rendered HTML and raw TeX). Using the Copy button + TeXClip is much cleaner.",
      },
      {
        question: "Does this also fix Claude and Perplexity equations?",
        answer: "Yes. Both the web cleaner and TeXClip handle ChatGPT, Claude, and Perplexity math syntax seamlessly.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Fix Broken Math Brackets Now",
    extensionKey: "texclip",
  },
  {
    slug: "export-claude-artifacts-math-tables-to-overleaf",
    category: "texclip",
    title: "How to Export Claude Artifacts and Math Tables to Overleaf Without Errors",
    shortTitle: "Export Claude Math & Tables to Overleaf",
    metaDescription:
      "Convert Claude technical derivations, inline LaTeX, and Markdown tables into compile-ready Overleaf .tex with \\begin{equation} and booktabs.",
    directAnswer:
      "Claude writes clean Markdown tables and math, but pasting them directly into Overleaf causes compilation errors from unescaped %, _, &, Markdown pipe tables, and \\[...\\] blocks. Paste Claude's output into the CiteFlow AI LaTeX Cleaner to convert headings, equations, and tables into clean Overleaf .tex with booktabs formatting in one click.",
    readTime: "4 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Copy the Claude response or Markdown artifact",
        detail: "Copy the full derivation including headings, math formulas, and Markdown comparison tables.",
      },
      {
        title: "Select the 'Clean LaTeX (.tex)' tab",
        detail: "CiteFlow automatically converts # headings to \\section, \\[...\\] to \\begin{equation}, and Markdown tables to \\begin{tabular} with \toprule/\\midrule/\\bottomrule.",
      },
      {
        title: "Download .tex or paste straight into Overleaf",
        detail: "Add \\usepackage{booktabs} and \\usepackage{amsmath} in your Overleaf preamble and compile with zero syntax errors. If the same table is stored in Excel or Google Sheets instead of a Claude artifact, [convert the Excel or CSV table to LaTeX booktabs for Overleaf](/guides/export-excel-csv-tables-to-latex-booktabs-overleaf).",
      },
    ],
    beforeLabel: "Raw Claude Markdown table + math",
    beforeSnippet: `| Parameter | Meaning |
| --- | --- |
| \\\(\\\mu\\\) | Drift rate (5% error) |
| \\\(\\\sigma\\\) | Volatility_scale |`,
    afterLabel: "Compile-ready Overleaf LaTeX booktabs",
    afterSnippet: `\\begin{table}[htbp]
  \\centering
  \\begin{tabular}{ll}
    \toprule
    \textbf{Parameter} & \textbf{Meaning} \\\
    \\midrule
    $\\mu$ & Drift rate (5\\% error) \\\
    $\\sigma$ & Volatility\\_scale \\\
    \\bottomrule
  \\end{tabular}
\\end{table}`,
    faqs: [
      {
        question: "Does the cleaner escape % and _ outside of math mode without breaking math subscripts?",
        answer: "Yes. The parser splits inline $...$ spans from prose, escaping special LaTeX characters in prose while leaving math subscripts like d_k untouched.",
      },
      {
        question: "Which LaTeX packages are needed for booktabs tables?",
        answer: "Include \\usepackage{booktabs} and \\usepackage{amsmath,amssymb} in your Overleaf document preamble.",
      },
      {
        question: "Can TeXClip export directly from claude.ai?",
        answer: "Yes. The TeXClip browser extension adds a 1-click export menu inside claude.ai for .tex, .docx, and .md.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Convert Claude Output to Overleaf .tex",
    extensionKey: "texclip",
  },
  {
    slug: "convert-perplexity-citations-to-bibtex-or-obsidian",
    category: "texclip",
    title: "How to Convert Perplexity Citations to BibTeX or Obsidian Markdown",
    shortTitle: "Clean Perplexity Citations for Obsidian & LaTeX",
    metaDescription:
      "Strip noisy [1][2] inline brackets from Perplexity research answers, normalize math delimiters for Obsidian, and verify DOIs for BibTeX.",
    directAnswer:
      "Perplexity answers include inline bracket citations like [1][2] and mixed LaTeX math delimiters that clutter Obsidian notes and break LaTeX builds. Enable 'Strip [1][2] citations' in the CiteFlow Cleaner to produce clean Obsidian Markdown with $ / $$ math, then verify any cited paper DOIs in the BibTeX Auditor to build a valid .bib file.",
    readTime: "3 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Paste your Perplexity answer into the cleaner",
        detail: "Toggle 'Strip inline [1][2] citations' to remove raw footnote numbers from body paragraphs cleanly.",
      },
      {
        title: "Switch to the Obsidian Markdown (.md) tab",
        detail: "All \\(...\\) and \\[...\\] equations are converted to Obsidian's native $ and $$ MathJax delimiters.",
      },
      {
        title: "Turn cited paper DOIs into verified BibTeX",
        detail: "Paste any paper DOIs from Perplexity's sources into the CiteFlow BibTeX Auditor to generate retraction-checked BibTeX.",
      },
    ],
    beforeLabel: "Raw Perplexity output with citation clutter",
    beforeSnippet: `Self-attention scales as \\\(O(n^2 d)\\\) per layer [1][2], whereas RNNs require \\\(O(n)\\\) sequential steps [3].`,
    afterLabel: "Clean Obsidian Markdown",
    afterSnippet: `Self-attention scales as $O(n^2 d)$ per layer, whereas RNNs require $O(n)$ sequential steps.`,
    faqs: [
      {
        question: "Why do Perplexity equations sometimes fail to render in Obsidian?",
        answer: "Obsidian's MathJax renderer expects $...$ and $$...$$ delimiters rather than \\(...\\) and \\[...\\].",
      },
      {
        question: "Does stripping [1][2] remove array indexing inside LaTeX math?",
        answer: "No—our cleaner targets citation bracket clusters while preserving your mathematical expressions.",
      },
      {
        question: "Does TeXClip support perplexity.ai directly?",
        answer: "Yes. TeXClip supports ChatGPT, Claude, and Perplexity with one unified export toolbar.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Clean Perplexity Output Now",
    extensionKey: "texclip",
  },
  {
    slug: "copy-chatgpt-tables-to-latex-booktabs-format",
    category: "texclip",
    title: "How to Convert ChatGPT Markdown Tables to Publication-Ready LaTeX Booktabs",
    shortTitle: "ChatGPT Tables to LaTeX Booktabs",
    metaDescription:
      "Turn ChatGPT pipe-delimited Markdown tables with inline math into clean IEEE/ACM LaTeX booktabs tables in one click.",
    directAnswer:
      "ChatGPT generates comparison tables using Markdown pipes (| Col 1 | Col 2 |), which LaTeX cannot compile. Paste the table into the CiteFlow AI LaTeX Cleaner with 'Booktabs tables' enabled to generate a publication-ready \\begin{table} environment using \toprule, \\midrule, and \\bottomrule with inline math preserved.",
    readTime: "3 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Paste any Markdown table from ChatGPT or Claude",
        detail: "Works with tables containing inline LaTeX formulas like \\(O(n^2)\\) or percentages like 98.4%.",
      },
      {
        title: "Keep 'Booktabs tables' enabled",
        detail: "Booktabs produces the crisp horizontal rules preferred by IEEE, ACM, NeurIPS, and Springer journals instead of cluttered vertical grid lines.",
      },
      {
        title: "Copy the generated \\begin{table} block into Overleaf",
        detail: "Zero manual ampersands (&) or trailing double backslashes (\\\) to type by hand.",
      },
    ],
    beforeLabel: "ChatGPT Markdown table",
    beforeSnippet: `| Model | Complexity | Sequential Ops |
| --- | --- | --- |
| Self-Attention | \\\(O(n^2 d)\\\) | \\\(O(1)\\\) |
| RNN | \\\(O(n d^2)\\\) | \\\(O(n)\\\) |`,
    afterLabel: "IEEE/NeurIPS LaTeX booktabs table",
    afterSnippet: `\\begin{table}[htbp]
  \\centering
  \\begin{tabular}{lll}
    \toprule
    \textbf{Model} & \textbf{Complexity} & \textbf{Sequential Ops} \\\
    \\midrule
    Self-Attention & $O(n^2 d)$ & $O(1)$ \\\
    RNN & $O(n d^2)$ & $O(n)$ \\\
    \\bottomrule
  \\end{tabular}
\\end{table}`,
    faqs: [
      {
        question: "Why do top journals prefer booktabs over \\hline?",
        answer: "Booktabs adds proper vertical padding around rules and eliminates vertical lines, making dense quantitative tables far easier to read.",
      },
      {
        question: "Can I switch back to standard \\hline if a template forbids booktabs?",
        answer: "Yes. Simply uncheck 'Booktabs tables' in the cleaner to emit standard \\hline rules.",
      },
      {
        question: "Are header cells bolded automatically?",
        answer: "Yes, header cells are wrapped in \textbf{...} automatically.",
      },
    ],
    toolPath: "/tools/csv-to-latex-booktabs",
    toolLabel: "Open CSV & Markdown to LaTeX Booktabs Generator",
    extensionKey: "texclip",
  },
  {
    slug: "chatgpt-to-docx-native-word-equations-without-screenshots",
    category: "texclip",
    title: "How to Export ChatGPT to Word .docx With Editable Equations (No Screenshots)",
    shortTitle: "Export ChatGPT to Word .docx (No Screenshots)",
    metaDescription:
      "Generate a real Microsoft Word .docx file or Word-ready MathML clipboard directly in your browser from ChatGPT math and tables.",
    directAnswer:
      "Taking screenshots of ChatGPT equations produces blurry, uneditable images that fail journal formatting checks. Instead, generate a real OpenXML .docx document or copy KaTeX MathML directly into Word using the CiteFlow Cleaner—100% locally in your browser without uploading sensitive research notes to third-party servers.",
    readTime: "4 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Paste your ChatGPT math & tables into the cleaner",
        detail: "Preview the rendered KaTeX output in real time to verify every symbol and fraction.",
      },
      {
        title: "Choose Word .docx download or MathML clipboard copy",
        detail: "Download a standalone .docx file with structured headings and bordered Word tables, or click 'Copy Word-Ready MathML' to paste editable native Word equations into an existing document.",
      },
      {
        title: "Install TeXClip for 1-click full-thread export",
        detail: "Export multi-turn ChatGPT and Claude threads directly to .docx without copying messages one by one.",
      },
    ],
    beforeLabel: "Screenshot workflow (broken & uneditable)",
    beforeSnippet: `- Blurry PNG screenshots in Word
- Cannot edit subscripts, font size, or equation numbers
- Fails IEEE/Elsevier Word template checks`,
    afterLabel: "CiteFlow / TeXClip workflow",
    afterSnippet: `- Native editable Microsoft Word equations (MathML -> OMML)
- Structured Word tables & headings in .docx
- 100% local browser execution`,
    faqs: [
      {
        question: "Does downloading .docx require Microsoft Office on my computer to generate?",
        answer: "No. CiteFlow builds a standards-compliant OpenXML .docx archive right inside your browser using JSZip.",
      },
      {
        question: "Does the generated .docx open in Google Docs and LibreOffice Writer too?",
        answer: "Yes. Standard .docx files open cleanly in Microsoft Word, LibreOffice Writer, WPS Office, and Google Docs.",
      },
      {
        question: "What is included in TeXClip Pro ($15 lifetime)?",
        answer: "TeXClip Pro unlocks 1-click full-conversation export across ChatGPT, Claude, and Perplexity with batch .docx, .tex, and .md export via a one-time $15 lifetime license.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Export ChatGPT to Word .docx",
    extensionKey: "texclip",
  },
  {
    slug: "fix-claude-latex-dollar-sign-delimiters-obsidian",
    category: "texclip",
    title: "How to Fix Claude and ChatGPT LaTeX Delimiters for Obsidian MathJax",
    shortTitle: "Fix AI LaTeX Delimiters for Obsidian",
    metaDescription:
      "Automatically convert \\( ... \\), \\[ ... \\], and stray spaces inside $ ... $ into clean Obsidian MathJax Markdown.",
    directAnswer:
      "Obsidian's MathJax parser requires single dollar signs ($x$) with no leading or trailing spaces for inline math, and double dollar signs ($$...$$) on their own lines for display equations. ChatGPT and Claude frequently emit \\(...\\), \\[...\\], or padded '$ x $' delimiters that fail to render. Our browser cleaner normalizes every delimiter for Obsidian in one click.",
    readTime: "3 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Paste raw AI Markdown into the cleaner",
        detail: "Supports mixed \\(...\\), \\[...\\], and broken '$ x + y $' spacing.",
      },
      {
        title: "Open the 'Obsidian Markdown (.md)' tab",
        detail: "Every equation is rewritten into strict Obsidian MathJax syntax ($...$ and $$...$$) with clean blank-line spacing.",
      },
      {
        title: "Copy or download .md straight into your Obsidian vault",
        detail: "Drop the file into your vault and enjoy instant, error-free equation rendering.",
      },
    ],
    beforeLabel: "Broken in Obsidian (padded $ and \\( \\))",
    beforeSnippet: `Where $ \\alpha + \\beta $ satisfies \\\( \\\alpha > 0 \\\):
\\\[ \\\int_0^1 x^2 \\\, dx = \\\frac{1}{3} \\\]`,
    afterLabel: "Valid Obsidian MathJax Markdown",
    afterSnippet: `Where $\\alpha + \\beta$ satisfies $\\alpha > 0$:

$$
\\int_0^1 x^2 \\, dx = \\frac{1}{3}
$$`,
    faqs: [
      {
        question: "Why does '$ x $' fail to render in Obsidian?",
        answer: "Obsidian's Markdown parser intentionally ignores dollar signs with adjacent spaces so currency values like '$ 5 and $ 10' don't accidentally trigger math mode.",
      },
      {
        question: "Does this work for Notion and Typora too?",
        answer: "Yes. Normalized $...$ and $$...$$ syntax is the universal standard across Obsidian, Typora, Hugo, and Zettlr.",
      },
      {
        question: "Are my research notes saved anywhere?",
        answer: "Never. All text transformation runs strictly in client-side JavaScript inside your browser tab.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Normalize Math for Obsidian",
    extensionKey: "texclip",
  },
  {
    slug: "batch-export-ai-research-chats-to-latex-manuscript",
    category: "texclip",
    title: "How to Turn Long AI Research Conversations Into Clean LaTeX Sections",
    shortTitle: "Turn AI Research Chats Into LaTeX Sections",
    metaDescription:
      "Convert multi-step mathematical derivations and experimental tables from ChatGPT or Claude into structured LaTeX sections for your paper.",
    directAnswer:
      "Turning a long ChatGPT or Claude derivation into a LaTeX manuscript section usually means manually fixing dozens of headings, math blocks, and pipe tables. Use the CiteFlow Cleaner to batch-convert Markdown headings into \\section/\\subsection commands, display math into numbered \\begin{equation} blocks, and tables into booktabs—or use TeXClip to export entire threads in one click.",
    readTime: "4 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Gather the derivation turns from ChatGPT or Claude",
        detail: "Paste one or multiple responses into the cleaner—all sections, equations, and tables are processed together.",
      },
      {
        title: "Review the live KaTeX preview for formula typos",
        detail: "Spot missing braces or malformed fractions before pasting into Overleaf.",
      },
      {
        title: "Export a single clean .tex file",
        detail: "Click Download .tex and include it in your paper via \\input{derivation.tex}.",
      },
    ],
    beforeLabel: "Raw multi-section Markdown from AI chat",
    beforeSnippet: `## Degradation Model
Under drift \\\(\\\mu\\\):
\\\[ X(t) = X(0) + \\\mu t + \\\sigma B(t) \\\]`,
    afterLabel: "Structured LaTeX ready for \\input{}",
    afterSnippet: `\\subsection{Degradation Model}
Under drift $\\mu$:
\\begin{equation}
  X(t) = X(0) + \\mu t + \\sigma B(t)
\\end{equation}`,
    faqs: [
      {
        question: "Should I verify equations generated by AI before publishing?",
        answer: "Always. Rendering them in KaTeX and reviewing the clean LaTeX makes it much easier to verify every step of a derivation.",
      },
      {
        question: "Can I export multi-turn conversations automatically?",
        answer: "Yes. The TeXClip Chrome/Firefox extension exports an entire ChatGPT, Claude, or Perplexity thread into a single .tex or .docx file with one click.",
      },
      {
        question: "Does it support nested bold and italic formatting?",
        answer: "Yes, **bold** and *italic* text convert automatically to \textbf{} and \\emph{}.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Convert Derivation to .tex",
    extensionKey: "texclip",
  },
  {
    slug: "mathml-vs-omml-pasting-ai-equations-microsoft-word",
    category: "texclip",
    title: "MathML vs. OMML: How Microsoft Word Actually Parses Pasted LaTeX Math",
    shortTitle: "MathML vs. OMML in Microsoft Word",
    metaDescription:
      "Learn why MathML is the fastest bridge from ChatGPT LaTeX to native Microsoft Word OMML equations without Pandoc or cloud converters.",
    directAnswer:
      "Microsoft Word stores equations internally as OMML (Office Math Markup Language), but its clipboard natively accepts standard W3C MathML and translates it into editable OMML automatically on paste. By compiling LaTeX to MathML locally in the browser via KaTeX, CiteFlow and TeXClip let you paste editable Word equations without installing Pandoc or uploading files.",
    readTime: "4 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Translate raw LaTeX to W3C MathML",
        detail: "KaTeX parses LaTeX expressions in milliseconds and outputs clean standard <math> MathML markup.",
      },
      {
        title: "Write HTML + MathML to the system clipboard",
        detail: "Clicking 'Copy Word-Ready MathML' writes a rich text/html payload containing both formatted tables and MathML equations.",
      },
      {
        title: "Let Microsoft Word convert MathML to native OMML",
        detail: "Press Ctrl+V (or Cmd+V on macOS) in Word—every equation appears as a native editable Word Equation.",
      },
    ],
    beforeLabel: "Raw LaTeX (ignored by Word clipboard)",
    beforeSnippet: `\\\frac{w - X(0)}{\\\sqrt{2\\\pi \\\sigma^2 t^3}}`,
    afterLabel: "Standard MathML (auto-converted to OMML by Word)",
    afterSnippet: `<math xmlns="http://www.w3.org/1998/Math/MathML">
  <mfrac>
    <mrow><mi>w</mi><mo>-</mo><mi>X</mi><mo>(</mo><mn>0</mn><mo>)</mo></mrow>
    <msqrt><mn>2</mn><mi>π</mi><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>3</mn></msup></msqrt>
  </mfrac>
</math>`,
    faqs: [
      {
        question: "Do I need Pandoc installed on my machine?",
        answer: "No. Everything runs directly in your browser using KaTeX and JSZip—zero command-line setup.",
      },
      {
        question: "Does MathML pasting work on both Windows and macOS Word?",
        answer: "Yes. Microsoft Word 2016, 2019, 2021, and Microsoft 365 on both Windows and macOS natively convert pasted MathML to OMML.",
      },
      {
        question: "What if I want a standalone .docx file instead of copy-pasting?",
        answer: "Click 'Download .docx' in the cleaner or use TeXClip's 1-click thread exporter.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Try MathML Word Copy Now",
    extensionKey: "texclip",
  },
  {
    slug: "privacy-first-ai-chat-export-zero-cloud-upload",
    category: "texclip",
    title: "Why Browser-Local AI Chat Export Matters for Unpublished Research Privacy",
    shortTitle: "Privacy-First Local AI Chat Export",
    metaDescription:
      "Never paste unpublished proofs, grant drafts, or proprietary formulas into cloud converters. See how browser-local tools keep research data on-device.",
    directAnswer:
      "Many free online 'ChatGPT to Word' converters send your pasted text to remote backend servers for Pandoc conversion—exposing unpublished equations, grant proposals, or proprietary code to third-party logs. CiteFlow Tools and the TeXClip extension run 100% locally inside your browser using client-side KaTeX and JSZip, guaranteeing zero cloud upload.",
    readTime: "3 min read",
    updatedAt: "2026-12-26",
    steps: [
      {
        title: "Verify zero network requests during conversion",
        detail: "Open your browser DevTools Network tab while using the CiteFlow AI LaTeX & Word Cleaner: zero bytes of your text are sent anywhere.",
      },
      {
        title: "Generate .docx, .tex, and .md completely offline",
        detail: "Once the page loads, you can even disconnect Wi-Fi and continue converting equations and downloading .docx files.",
      },
      {
        title: "Use local browser extensions for daily workflow",
        detail: "Both CiteGuard and TeXClip follow a strict zero-backend architecture with no analytics tracking of your documents.",
      },
    ],
    beforeLabel: "Cloud converter risk",
    beforeSnippet: `POST https://third-party-converter.example/api/pandoc
Body: { "markdown": "<unpublished paper proof & proprietary table>" }`,
    afterLabel: "CiteFlow & TeXClip zero-backend architecture",
    afterSnippet: `100% Client-Side Execution (KaTeX + JSZip in Browser Memory)
Network payload of your manuscript text: 0 bytes`,
    faqs: [
      {
        question: "How can I verify that the AI LaTeX Cleaner sends zero data to a server?",
        answer: "Open Chrome DevTools -> Network tab, paste any text, click Download .docx, and confirm zero outbound API calls occur.",
      },
      {
        question: "What about the BibTeX Retraction Auditor—does it make network calls?",
        answer: "It only queries public Crossref and OpenAlex APIs directly from your browser with the DOI or title of each reference—never your manuscript prose.",
      },
      {
        question: "Are CiteGuard and TeXClip suitable for university and corporate labs?",
        answer: "Yes. Because both extensions have zero backend servers and require only minimal host permissions, they align with strict academic and enterprise privacy policies.",
      },
    ],
    toolPath: "/tools/ai-latex-word-cleaner",
    toolLabel: "Use Offline-Capable Cleaner",
    extensionKey: "texclip",
  },
];

export const TEXCLIP_GUIDES: GuidePage[] = [...TEXCLIP_GUIDES_V1, ...TEXCLIP_GUIDES_V2];
