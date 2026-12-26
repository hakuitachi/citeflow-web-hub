import type { GuidePage } from "./guide-types";

export const WAVE3_GROUP_B_GUIDES: GuidePage[] = [
  {
    "slug": "copy-deepseek-math-formulas-to-microsoft-word-cleanly",
    "category": "texclip",
    "title": "How to Copy DeepSeek R1 Math Formulas to Microsoft Word Without Garbled LaTeX",
    "shortTitle": "Copy DeepSeek R1 Math to Word Cleanly",
    "metaDescription": "Stop DeepSeek R1 and V3 formulas from pasting into Microsoft Word as raw backslashes, mixed delimiters, or leftover reasoning text. Convert them to editable Word equations locally.",
    "directAnswer": "DeepSeek R1 and V3 often mix \\( ... \\), \\[ ... \\], and dollar-delimited math, and R1 may prepend a reasoning block before the derivation. Microsoft Word does not turn those delimiters into equations on paste, so formulas arrive as raw backslashes. Copy the answer text, strip any thinking block, then convert the LaTeX locally into native Word OMML or a .docx so each formula opens in Word's equation editor.",
    "steps": [
      {
        "title": "Copy DeepSeek's answer, not the reasoning trace",
        "detail": "If DeepSeek R1 shows a thinking section, copy only the final derivation. Reasoning text often repeats the same formula with different delimiters and creates duplicate equations in Word."
      },
      {
        "title": "Normalize mixed \\( \\), \\[ \\], and $ delimiters",
        "detail": "Paste the Markdown into the free AI LaTeX & Word Cleaner. It detects delimiter style automatically and previews the math with KaTeX before conversion."
      },
      {
        "title": "Export native Word OMML or download .docx",
        "detail": "Use the Word-ready MathML clipboard for a single formula, or download a .docx so display equations, fractions, and integrals become editable Office Math objects."
      },
      {
        "title": "Open the equation in Word to confirm it is editable",
        "detail": "Double-click the formula. If the Equation ribbon appears, the conversion succeeded. If you still see backslashes, the source still contained an unconverted delimiter or a leftover code fence."
      }
    ],
    "beforeLabel": "DeepSeek R1 paste into Word",
    "beforeSnippet": "<think>derive the loss...</think>\nThe objective is \\( \\mathcal{L} = \\frac{1}{N}\\sum_i (y_i-\\hat y_i)^2 \\)\n\\[ \\nabla_\\theta \\mathcal{L} = \\frac{2}{N} X^\\top (X\\theta - y) \\]",
    "afterLabel": "Native editable Word equations",
    "afterSnippet": "The objective is [Word Equation: L = (1/N) Σ_i (y_i − ŷ_i)²]\n[Display Word Equation: ∇_θ L = (2/N) Xᵀ (Xθ − y)]",
    "faqs": [
      {
        "question": "Why do DeepSeek formulas paste as raw LaTeX in Word?",
        "answer": "Word's paste handler treats \\( \\), \\[ \\], and $...$ as ordinary text unless the content is MathML or OMML. DeepSeek emits LaTeX source, so the backslashes remain visible."
      },
      {
        "question": "Does this work for DeepSeek V3 as well as R1?",
        "answer": "Yes. V3 usually omits the thinking block, but it still mixes inline and display LaTeX delimiters. The same local conversion path produces editable Word equations."
      },
      {
        "question": "Can I export a full DeepSeek conversation instead of one formula?",
        "answer": "The free web cleaner handles pasted snippets. TeXClip Pro ($15 lifetime) exports full ChatGPT, Claude, and Perplexity threads to .docx; for DeepSeek, paste the copied answer into the cleaner or TeXClip workflow the same way."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Convert DeepSeek Math to Native Word",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-deepseek-math-delimiters-obsidian-mathjax",
    "category": "texclip",
    "title": "How to Fix DeepSeek Math Delimiters That Break Obsidian MathJax Rendering",
    "shortTitle": "Fix DeepSeek Delimiters in Obsidian",
    "metaDescription": "Convert DeepSeek \\( \\) and \\[ \\] math into Obsidian $ and $$ delimiters without damaging code blocks, currency signs, or R1 reasoning traces.",
    "directAnswer": "Obsidian MathJax renders $...$ and $$...$$, but DeepSeek commonly wraps math in \\( ... \\) and \\[ ... \\]. A blind global replace of \\( can also rewrite escaped parentheses inside code fences. Normalize delimiters only outside fenced code, drop any <think> block, and keep a space or newline around display math so Obsidian Live Preview and Reading View both render the equation.",
    "steps": [
      {
        "title": "Separate the final answer from DeepSeek reasoning",
        "detail": "R1 reasoning traces often contain the same equation twice. Keep the final answer so Obsidian does not store duplicate math blocks."
      },
      {
        "title": "Convert delimiters outside code fences only",
        "detail": "Map \\(...\\) to $...$ and \\[...\\] to $$...$$. Leave ``` code blocks untouched so escaped parentheses in source code stay intact."
      },
      {
        "title": "Protect currency and escaped dollar signs",
        "detail": "Do not convert a literal \\$ or a currency amount such as $12 into math. Obsidian treats an unescaped $ as a math opener."
      },
      {
        "title": "Check both Live Preview and Reading View",
        "detail": "Display math needs the opening and closing $$ on their own lines when the block is multi-line. If Live Preview shows raw TeX, the closing delimiter is usually glued to following prose."
      }
    ],
    "beforeLabel": "DeepSeek Markdown pasted into Obsidian",
    "beforeSnippet": "<think>use the chain rule</think>\nThe gradient is \\( \\nabla_x f = 2x \\) and\n\\[ \\frac{\\partial L}{\\partial \\theta} = X^\\top (\\hat y - y) \\]",
    "afterLabel": "Obsidian MathJax-ready Markdown",
    "afterSnippet": "The gradient is $\\nabla_x f = 2x$ and\n\n$$\n\\frac{\\partial L}{\\partial \\theta} = X^\\top (\\hat y - y)\n$$",
    "faqs": [
      {
        "question": "Why does a regex replace of \\( break my Obsidian notes?",
        "answer": "Code samples and escaped parentheses also contain backslash-parenthesis sequences. Restrict delimiter conversion to prose outside fenced code blocks."
      },
      {
        "question": "Should inline DeepSeek math use $ or $$?",
        "answer": "Use $...$ for inline math and $$...$$ for display math. Obsidian MathJax follows that convention in both Live Preview and Reading View."
      },
      {
        "question": "Can TeXClip produce Obsidian-ready Markdown?",
        "answer": "Yes. TeXClip's Obsidian export normalizes math delimiters locally. The free tier copies a single message; Pro ($15 lifetime) exports a full thread."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Normalize DeepSeek Math for Obsidian",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "export-google-gemini-math-equations-to-editable-word-docx",
    "category": "texclip",
    "title": "How to Export Google Gemini Math Equations to Editable Word (.docx)",
    "shortTitle": "Export Gemini Math to Editable Word",
    "metaDescription": "Turn Google Gemini math derivations into editable Microsoft Word equations instead of dollar signs, flattened text, or screenshots.",
    "directAnswer": "Google Gemini's Export to Docs path often flattens equations into plain text or images, and copying the rendered page into Word keeps dollar signs or screenshots. Copy Gemini's Markdown source, convert the LaTeX locally to OMML, and open the resulting .docx in Word. Fractions, integrals, and multi-step derivations then remain editable equation objects.",
    "steps": [
      {
        "title": "Copy Gemini's Markdown, not a screenshot",
        "detail": "Use the response copy control so LaTeX source is preserved. Screenshots cannot be edited and lose equation structure."
      },
      {
        "title": "Avoid relying on Gemini Export to Docs for equations",
        "detail": "Docs export is convenient for prose, but math frequently degrades into linear text. Convert the copied LaTeX yourself before it reaches Word."
      },
      {
        "title": "Generate a native .docx with OMML equations",
        "detail": "Paste the Markdown into the AI LaTeX & Word Cleaner and download .docx. Each formula is stored as Office Math, not as a picture."
      },
      {
        "title": "Verify multi-step derivations stay editable",
        "detail": "Check a fraction and an integral. Both should open in Word's equation editor with the original structure intact."
      }
    ],
    "beforeLabel": "Gemini equation after Docs export or plain paste",
    "beforeSnippet": "The Gaussian integral is $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}$\nand the derivative is $$\\frac{d}{dx}\\tanh(x)=1-\\tanh^2(x)$$",
    "afterLabel": "Editable Word .docx equations",
    "afterSnippet": "[Word Equation: ∫_{-∞}^{∞} e^{-x²} dx = √π]\n[Display Word Equation: d/dx tanh(x) = 1 − tanh²(x)]",
    "faqs": [
      {
        "question": "Why does Gemini Export to Docs lose equation formatting?",
        "answer": "That export prioritizes document text. Rendered math can be flattened, so the Word file you later download from Docs may no longer contain editable equations."
      },
      {
        "question": "Is pasting MathML into Word more reliable than a .docx?",
        "answer": "Clipboard MathML works in many Windows Word builds, but a .docx with embedded OMML is more consistent across Windows and macOS."
      },
      {
        "question": "Does the conversion upload the Gemini chat?",
        "answer": "No. The CiteFlow cleaner and TeXClip convert math in the browser. Unpublished derivations are not sent to a conversion server."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Export Gemini Math to Word .docx",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-google-gemini-latex-missing-backslashes-overleaf",
    "category": "texclip",
    "title": "How to Fix Google Gemini LaTeX Copy-Paste That Drops Backslashes in Overleaf",
    "shortTitle": "Fix Gemini Missing Backslashes in Overleaf",
    "metaDescription": "Repair Google Gemini LaTeX that loses backslashes, breaks subscripts, or escapes commands when pasted into Overleaf.",
    "directAnswer": "Copying rendered Gemini output, or copying through a rich-text clipboard, can drop backslashes so \\frac becomes frac and x_i loses its subscript grouping. Overleaf then shows undefined commands or italic letters instead of math. Copy the raw Markdown or code view, restore missing command backslashes, and recompile a minimal equation before pasting the section into the manuscript.",
    "steps": [
      {
        "title": "Copy the LaTeX source, not the rendered preview",
        "detail": "If Gemini shows a rendered formula, use the copy action that returns Markdown or the code block. Rendered HTML often omits the backslash characters."
      },
      {
        "title": "Look for commands that lost their backslash",
        "detail": "Common breakages are frac, sqrt, sum, int, alpha, and begin{equation}. Restore the leading backslash and wrap multi-character subscripts in braces."
      },
      {
        "title": "Repair broken subscripts and superscripts",
        "detail": "Gemini sometimes writes x_i j or x^2 3 after a line wrap. Group them as x_{ij} and x^{23} when that was the intended expression."
      },
      {
        "title": "Compile the snippet alone in Overleaf",
        "detail": "Paste the cleaned equation into a small test document. Fix undefined control sequences before merging it into the paper."
      }
    ],
    "beforeLabel": "Gemini paste with dropped backslashes",
    "beforeSnippet": "\\begin{equation}\nfrac{1}{n} sum_{i=1}^{n} (x_i - mu)^2\n\\end{equation}",
    "afterLabel": "Restored Overleaf LaTeX",
    "afterSnippet": "\\begin{equation}\n\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2\n\\end{equation}",
    "faqs": [
      {
        "question": "Why does Gemini drop backslashes when I copy into Overleaf?",
        "answer": "The rendered view is HTML, not LaTeX source. Some copy paths serialize the visible text and omit command backslashes, especially inside code blocks."
      },
      {
        "question": "How do I tell a dropped backslash from a real undefined command?",
        "answer": "If the log says Undefined control sequence and the token is a known command name without a backslash, restore the backslash. If the command itself is misspelled, correct the name."
      },
      {
        "question": "Can the cleaner restore Overleaf-ready .tex?",
        "answer": "Yes. The AI LaTeX cleaner normalizes delimiters and exports clean .tex. TeXClip Pro can export a longer thread to Overleaf format."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Clean Gemini LaTeX for Overleaf",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "convert-ai-chemistry-equations-mhchem-to-word-overleaf",
    "category": "texclip",
    "title": "How to Convert ChatGPT and DeepSeek Chemistry Equations (mhchem) to Word and Overleaf",
    "shortTitle": "Convert mhchem Chemistry Equations",
    "metaDescription": "Convert ChatGPT or DeepSeek \\ce{...} chemistry formulas into editable Word equations or Overleaf LaTeX with the mhchem package.",
    "directAnswer": "AI chemistry answers often use mhchem syntax such as \\ce{2H2 + O2 -> 2H2O}. Word's equation engine does not understand \\ce, so the command pastes as raw text. For Overleaf, load \\usepackage[version=4]{mhchem}. For Word, expand \\ce into ordinary subscripts, superscripts, and reaction arrows, then convert that LaTeX to native OMML.",
    "steps": [
      {
        "title": "Identify mhchem commands in the AI output",
        "detail": "Look for \\ce{...}, \\pu{...}, and arrows such as ->, <=>, or \\rightleftharpoons inside chemistry blocks."
      },
      {
        "title": "Keep mhchem for Overleaf",
        "detail": "Add \\usepackage[version=4]{mhchem} and leave \\ce intact. This preserves charges, states of matter, and equilibrium arrows."
      },
      {
        "title": "Expand \\ce before converting to Word",
        "detail": "Rewrite \\ce{H2O} as \\mathrm{H_2O} and reaction arrows as \\rightarrow or \\rightleftharpoons so the Word converter can emit OMML subscripts."
      },
      {
        "title": "Check charges and stoichiometric coefficients",
        "detail": "Confirm that 2H2 stays a coefficient plus subscript, and that ionic charges such as SO4^2- remain superscripts."
      }
    ],
    "beforeLabel": "AI mhchem source Word cannot parse",
    "beforeSnippet": "\\ce{2H2 + O2 -> 2H2O}\n\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}",
    "afterLabel": "Overleaf mhchem and Word-ready expansion",
    "afterSnippet": "% Overleaf: \\usepackage[version=4]{mhchem}\n\\ce{2H2 + O2 -> 2H2O}\n\n% Word expansion:\n\\mathrm{2H_2 + O_2 \\rightarrow 2H_2O}",
    "faqs": [
      {
        "question": "Why does Word show \\ce{H2O} instead of a chemical formula?",
        "answer": "\\ce is an mhchem macro. Word does not load LaTeX packages, so the command is not expanded into subscripts."
      },
      {
        "question": "Which mhchem version should Overleaf use?",
        "answer": "Use \\usepackage[version=4]{mhchem}. Version 4 is the current syntax expected by most recent chemistry examples."
      },
      {
        "question": "Can I keep equilibrium arrows in Word?",
        "answer": "Yes, after expanding them to standard LaTeX arrow commands such as \\rightleftharpoons, which convert to Word equation arrows."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Clean AI Chemistry Equations",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "copy-chatgpt-claude-math-into-google-docs-without-screenshots",
    "category": "texclip",
    "title": "How to Copy ChatGPT and Claude Math Into Google Docs Without Screenshots",
    "shortTitle": "Copy AI Math Into Google Docs",
    "metaDescription": "Paste ChatGPT or Claude LaTeX into Google Docs as editable equations by exporting a native OMML .docx first, instead of inserting screenshots.",
    "directAnswer": "Google Docs does not reliably accept pasted MathML or raw LaTeX, so direct paste usually leaves dollar signs or forces a screenshot. Export the AI math to a Word .docx that contains native OMML equations, then upload that .docx to Google Docs. Docs converts those equation objects into editable Google Docs equations more reliably than clipboard paste.",
    "steps": [
      {
        "title": "Copy the AI Markdown with LaTeX intact",
        "detail": "Use the message copy button in ChatGPT or Claude so delimiters and equation environments are preserved."
      },
      {
        "title": "Export a .docx with native OMML equations",
        "detail": "Convert the Markdown locally and download .docx. Do not paste MathML directly into Google Docs; that clipboard format is often ignored."
      },
      {
        "title": "Upload the .docx into Google Docs",
        "detail": "In Google Drive, open the .docx with Google Docs. Equations stored as OMML are imported as editable equation objects."
      },
      {
        "title": "Edit one imported equation to confirm",
        "detail": "Click the equation and check that Docs opens its equation toolbar rather than selecting an image."
      }
    ],
    "beforeLabel": "Direct paste into Google Docs",
    "beforeSnippet": "Loss: $$\\mathcal{L}(\\theta)=\\frac{1}{N}\\sum_{i=1}^{N}\\|f_\\theta(x_i)-y_i\\|^2$$",
    "afterLabel": "Imported from OMML .docx",
    "afterSnippet": "Loss: [Editable Google Docs equation: L(θ) = (1/N) Σ_i ||f_θ(x_i) − y_i||²]",
    "faqs": [
      {
        "question": "Why does pasting MathML into Google Docs fail?",
        "answer": "Google Docs clipboard import does not treat MathML the way Microsoft Word does, so the equation often becomes plain text."
      },
      {
        "question": "Will tables with inline math survive the .docx import?",
        "answer": "Tables usually import, and cell equations stored as OMML are more likely to remain editable than equations pasted as images."
      },
      {
        "question": "Is a screenshot ever acceptable?",
        "answer": "Only for a static slide. Screenshots cannot be edited, searched, or restyled, so use the .docx import path for documents you will revise."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Export AI Math to .docx for Google Docs",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-aligned-substack-mathbb-ai-math-word-omml",
    "category": "texclip",
    "title": "How to Fix Broken \\mathbb, \\substack, and \\operatorname When Pasting AI Math Into Word",
    "shortTitle": "Fix \\mathbb and \\substack in Word OMML",
    "metaDescription": "Map AI LaTeX macros such as \\mathbb, \\mathcal, \\substack, \\operatorname, and \\tfrac to Word-compatible equation markup before exporting OMML.",
    "directAnswer": "A separate guide covers exporting Claude \\begin{align} derivations. This page is about macro failures: Word OMML does not implement every LaTeX command. \\mathbb{R}, \\mathcal{L}, \\substack, \\operatorname{argmin}, and \\tfrac often paste as literal commands or collapse. Rewrite those macros into Unicode blackboard letters, explicit operator names, and stacked scripts that an OMML converter can represent, then export .docx.",
    "steps": [
      {
        "title": "List macros that survived as raw commands",
        "detail": "Search the Word paste for mathbb, mathcal, substack, operatorname, tfrac, and boldsymbol. Those are the usual unsupported tokens."
      },
      {
        "title": "Replace blackboard and calligraphic letters",
        "detail": "Map \\mathbb{R} to the Unicode double-struck R and \\mathcal{L} to a script L before OMML conversion, or use the converter's symbol map."
      },
      {
        "title": "Expand \\substack and \\operatorname",
        "detail": "Turn \\substack{i=1 \\\\ i \\ne j} into a stacked limit, and \\operatorname{argmin} into an upright operator name rather than italic letters."
      },
      {
        "title": "Re-export and inspect the Word equation",
        "detail": "Download .docx and confirm the special letters and stacked limits are equation objects, not leftover backslash text."
      }
    ],
    "beforeLabel": "Unsupported macros pasted into Word",
    "beforeSnippet": "\\[ \\operatorname*{argmin}_{\\theta \\in \\mathbb{R}^d} \\sum_{\\substack{i=1 \\\\ i \\ne j}}^n \\tfrac{1}{2}\\|x_i-x_j\\|^2 \\]",
    "afterLabel": "Word-compatible equation structure",
    "afterSnippet": "[Word Equation: argmin_{θ ∈ ℝ^d} Σ_{i=1, i≠j}^n (1/2) ||x_i − x_j||²]",
    "faqs": [
      {
        "question": "Is this the same problem as \\begin{align} export?",
        "answer": "No. Align export is about multi-line equation environments. This guide is about individual macros such as \\mathbb and \\substack that Word OMML does not parse."
      },
      {
        "question": "Which macros fail most often?",
        "answer": "\\mathbb, \\mathcal, \\mathfrak, \\substack, \\operatorname, \\tfrac, and some \\boldsymbol forms are the frequent failures in AI math pasted toward Word."
      },
      {
        "question": "Does KaTeX preview guarantee Word compatibility?",
        "answer": "No. KaTeX can render a macro that the OMML exporter still needs to rewrite. Check the downloaded .docx, not only the preview."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Convert Complex AI Math to Word",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "export-claude-artifacts-math-tables-to-word-docx",
    "category": "texclip",
    "title": "How to Export Claude Artifacts With Math Tables Directly to Word (.docx)",
    "shortTitle": "Export Claude Artifact Tables to Word",
    "metaDescription": "Export a Claude Artifact that mixes comparison tables and inline LaTeX into a formatted Word .docx with borders and editable equations.",
    "directAnswer": "Copying a Claude Artifact table into Word often drops borders and turns cell math into plain text. The existing Overleaf guide covers .tex output; for Word, copy the Artifact Markdown, convert tables to Word tables, and convert inline LaTeX to OMML inside each cell, then download .docx.",
    "steps": [
      {
        "title": "Copy the Artifact Markdown source",
        "detail": "Open the Artifact and copy its Markdown so pipe tables and $...$ math stay as source rather than rendered HTML."
      },
      {
        "title": "Keep table structure and cell math together",
        "detail": "Do not split the table from its equations. Each cell that contains $...$ should be converted in place."
      },
      {
        "title": "Export .docx with Word tables and OMML cells",
        "detail": "Use the local cleaner or TeXClip to produce a .docx where the table keeps header styling and cell formulas are editable equations."
      },
      {
        "title": "Check borders and one math cell",
        "detail": "Confirm the header row is intact and that a cell equation opens in Word's equation editor."
      }
    ],
    "beforeLabel": "Claude Artifact Markdown",
    "beforeSnippet": "| Model | Accuracy | Loss |\n| --- | --- | --- |\n| Baseline | $0.812$ | $0.441$ |\n| Variant | $0.867$ | $0.318$ |",
    "afterLabel": "Word .docx table with editable cell math",
    "afterSnippet": "Word table:\nModel | Accuracy | Loss\nBaseline | [Equation: 0.812] | [Equation: 0.441]\nVariant | [Equation: 0.867] | [Equation: 0.318]",
    "faqs": [
      {
        "question": "How is this different from exporting Claude Artifacts to Overleaf?",
        "answer": "The Overleaf guide produces .tex and booktabs. This guide produces a Word .docx with table borders and OMML equations for coauthors who edit in Word."
      },
      {
        "question": "Why do Artifact tables lose borders in Word?",
        "answer": "Rendered Artifact HTML is not a Word table. Copying the visual layout often pastes tab-separated text without table styles."
      },
      {
        "question": "Can TeXClip export the whole Artifact?",
        "answer": "TeXClip Pro ($15 lifetime) exports full threads, including tables and equations, to .docx locally."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Export Claude Tables to Word .docx",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-obsidian-live-preview-multiline-math-blocks-ai-chat",
    "category": "texclip",
    "title": "How to Fix Obsidian Live Preview Breaking Multi-Line $$ Math From AI Chats",
    "shortTitle": "Fix Obsidian Live Preview $$ Blocks",
    "metaDescription": "Fix multi-line $$ equation blocks copied from ChatGPT or Claude that render in Obsidian Reading View but break in Live Preview.",
    "directAnswer": "Multi-line $$ blocks from ChatGPT or Claude often render in Obsidian Reading View but fail in Live Preview when the $$ markers share a line with text, the block is indented inside a list or callout without the required prefix, or a trailing backslash leaves stray whitespace. Put display delimiters on their own lines, preserve callout or quote prefixes on every line, and remove trailing spaces after \\\\.",
    "steps": [
      {
        "title": "Put opening and closing $$ on their own lines",
        "detail": "Live Preview is stricter when $$ is glued to the equation or to the following sentence. Isolate both delimiters."
      },
      {
        "title": "Repeat quote or callout prefixes on every line",
        "detail": "Inside a blockquote or callout, each math line needs the > prefix. A missing prefix breaks Live Preview even if Reading View recovers."
      },
      {
        "title": "Remove trailing whitespace after line breaks",
        "detail": "A backslash followed by spaces can stop the math parser. Trim the ends of multi-line equation rows."
      },
      {
        "title": "Compare Live Preview with Reading View",
        "detail": "If only Live Preview fails, the cause is usually delimiter placement or a missing prefix, not the equation itself."
      }
    ],
    "beforeLabel": "Broken Live Preview block",
    "beforeSnippet": "> [!note] Derivation\n> $$\\begin{aligned}\n a &= b + c \\\\\n d &= e\n\\end{aligned}$$",
    "afterLabel": "Live Preview-safe block",
    "afterSnippet": "> [!note] Derivation\n> $$\n> \\begin{aligned}\n> a &= b + c \\\\\n> d &= e\n> \\end{aligned}\n> $$",
    "faqs": [
      {
        "question": "Why does Reading View work when Live Preview does not?",
        "answer": "The two renderers parse Markdown boundaries differently. Live Preview is more sensitive to $$ sharing a line with other text and to missing quote prefixes."
      },
      {
        "question": "Do lists cause the same break?",
        "answer": "Yes. An indented list item can detach the closing $$ from the math block. Keep the display block consistently indented or unindent it."
      },
      {
        "question": "Can I normalize this automatically?",
        "answer": "The AI LaTeX cleaner can normalize display delimiters for Obsidian Markdown. Review callout prefixes afterward because those are document structure, not math syntax."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Normalize AI Math for Obsidian",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "strip-chatgpt-canvas-deepseek-thinking-tags-for-overleaf",
    "category": "texclip",
    "title": "How to Strip ChatGPT Canvas Wrappers and DeepSeek Thinking Tags Before Overleaf",
    "shortTitle": "Strip Canvas and Thinking Tags for Overleaf",
    "metaDescription": "Remove ChatGPT Canvas Markdown wrappers, DeepSeek reasoning blocks, and stray citation markers before pasting generated sections into Overleaf.",
    "directAnswer": "ChatGPT Canvas and DeepSeek R1 often wrap useful LaTeX in Markdown headings, bold markers, code fences, or <think> reasoning. Pasting that mixture into Overleaf causes stray # characters, literal asterisks, and text that should never appear in the paper. Remove wrappers and reasoning first, then convert Markdown headings and bold to \\section{} and \\textbf{}, and keep equation environments.",
    "steps": [
      {
        "title": "Delete reasoning and Canvas chrome",
        "detail": "Remove <think>...</think> blocks, Canvas labels, and fenced-code wrappers that surround the actual section."
      },
      {
        "title": "Convert Markdown structure to LaTeX",
        "detail": "Turn # headings into \\section{}, ## into \\subsection{}, and **bold** into \\textbf{}."
      },
      {
        "title": "Keep math environments and escape special characters",
        "detail": "Preserve \\begin{equation} blocks. Escape %, &, and _ that appear in prose outside math."
      },
      {
        "title": "Compile the cleaned section in Overleaf",
        "detail": "Check that no Markdown markers remain and that citations are real \\cite{} keys rather than bracketed chat footnotes."
      }
    ],
    "beforeLabel": "Canvas / DeepSeek draft",
    "beforeSnippet": "<think>outline the method</think>\n## Method\nWe minimize **the loss**:\n```latex\n\\begin{equation}\nL = \\|y - \\hat y\\|^2\n\\end{equation}\n```",
    "afterLabel": "Clean Overleaf section",
    "afterSnippet": "\\section{Method}\nWe minimize \\textbf{the loss}:\n\\begin{equation}\nL = \\|y - \\hat y\\|^2\n\\end{equation}",
    "faqs": [
      {
        "question": "Are DeepSeek thinking tags valid LaTeX?",
        "answer": "No. <think> blocks are model reasoning markup. They must be removed before compilation."
      },
      {
        "question": "Will Markdown headings compile in Overleaf?",
        "answer": "A leading # is a LaTeX comment character in some contexts and is not a section command. Convert headings explicitly."
      },
      {
        "question": "Should I also verify citations in the generated section?",
        "answer": "Yes. If the model invented references, audit them with the BibTeX retraction auditor before submission."
      }
    ],
    "toolPath": "/tools/ai-latex-word-cleaner",
    "toolLabel": "Clean AI Drafts for Overleaf",
    "extensionKey": "texclip",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "verify-deepseek-gemini-citations-hallucinated-dois",
    "category": "citeguard",
    "title": "How to Verify DeepSeek and Gemini Citations for Hallucinated DOIs",
    "shortTitle": "Verify DeepSeek & Gemini Citations",
    "metaDescription": "Batch-check references generated by DeepSeek or Google Gemini for fake DOIs, swapped authors, and nonexistent papers using Crossref and OpenAlex.",
    "directAnswer": "DeepSeek and Gemini can produce a real-looking title paired with a DOI that does not exist, or a real DOI attached to the wrong authors. Paste the generated BibTeX or DOI list into the browser-local BibTeX auditor, which compares each DOI and title against Crossref and OpenAlex. Replace entries whose DOI returns 404 or whose registered title does not match.",
    "steps": [
      {
        "title": "Collect the model-generated references",
        "detail": "Export or copy the BibTeX, DOI list, or reference lines from DeepSeek or Gemini into one paste."
      },
      {
        "title": "Check DOI existence and title agreement",
        "detail": "A DOI that resolves is not enough. Compare the registered title and first author with the generated citation."
      },
      {
        "title": "Flag swapped authors and invented venues",
        "detail": "Hallucinations often keep a plausible title while mixing authors from a different paper or inventing a journal name."
      },
      {
        "title": "Replace failed entries with registry metadata",
        "detail": "Use the verified Crossref or OpenAlex record, and keep your citation key if the entry came from a .bib file."
      }
    ],
    "beforeLabel": "Generated citation with mismatched DOI",
    "beforeSnippet": "@article{example2019,\n  title = {Attention Is All You Need},\n  author = {Example, Ada},\n  doi = {10.5555/not-a-real-doi},\n  year = {2019}\n}",
    "afterLabel": "Registry-checked result",
    "afterSnippet": "Status: hallucinated or mismatched DOI\nAction: replace with the verified record, or remove the citation if no matching work exists.",
    "faqs": [
      {
        "question": "How is this different from checking ChatGPT references?",
        "answer": "The verification method is the same registry comparison, but DeepSeek and Gemini have their own citation habits, including reasoning traces that repeat unverified sources. This guide targets those model outputs specifically."
      },
      {
        "question": "Can a real DOI still be wrong?",
        "answer": "Yes. A valid DOI can point to a different paper than the title claims. Title and author agreement must be checked."
      },
      {
        "question": "Does the audit upload my bibliography?",
        "answer": "The auditor runs in the browser and queries public Crossref and OpenAlex metadata. It does not upload the manuscript."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Audit DeepSeek & Gemini References",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-biblatex-biber-utf8-invalid-date-errors-overleaf",
    "category": "citeguard",
    "title": "How to Fix biblatex and Biber UTF-8 and Invalid Date Errors in Overleaf",
    "shortTitle": "Fix Biber Invalid Date and UTF-8 Errors",
    "metaDescription": "Fix Biber 'Invalid format of field date' errors, bad urldate values, and hidden UTF-8 characters such as BOM or zero-width spaces in Overleaf.",
    "directAnswer": "Biber validates dates more strictly than classic BibTeX. A month name, a year range written loosely, or a urldate that is not ISO-8601 can produce 'Invalid format of field date'. Hidden BOM or zero-width characters can also break parsing. Normalize date fields to YYYY or YYYY-MM-DD, strip invisible characters, and read biber.blg for the exact entry key.",
    "steps": [
      {
        "title": "Open biber.blg and note the entry key",
        "detail": "The Biber log names the entry and field. Start there instead of scanning the whole .bib file."
      },
      {
        "title": "Rewrite dates as ISO-8601",
        "detail": "Use date = {2024-03-18} or year = {2024}. Do not put month names such as March into a biblatex date field."
      },
      {
        "title": "Fix urldate separately",
        "detail": "urldate must use the same ISO format. A locale date such as 18/03/2024 is a common failure."
      },
      {
        "title": "Remove BOM and zero-width characters",
        "detail": "Re-save the .bib as UTF-8 without BOM, and delete zero-width spaces that arrived from web copy-paste."
      }
    ],
    "beforeLabel": "Biber-invalid fields",
    "beforeSnippet": "@article{sample2024,\n  author = {Rivera, Sam},\n  title = {A Synthetic Benchmark Note},\n  date = {March 2024},\n  urldate = {18/03/2024}\n}",
    "afterLabel": "Biber-valid fields",
    "afterSnippet": "@article{sample2024,\n  author = {Rivera, Sam},\n  title = {A Synthetic Benchmark Note},\n  date = {2024-03},\n  urldate = {2024-03-18}\n}",
    "faqs": [
      {
        "question": "Why does BibTeX accept a month that Biber rejects?",
        "answer": "Classic BibTeX stores month as a free-form field. biblatex expects date fields in ISO-8601 form, so Biber reports an invalid date."
      },
      {
        "question": "Can a hidden character cause a UTF-8 error?",
        "answer": "Yes. A BOM at the start of the file or a zero-width space inside a field can make Biber reject otherwise valid UTF-8 text."
      },
      {
        "question": "Should I switch back to BibTeX to avoid the error?",
        "answer": "Only if the template allows it. If the project uses biblatex, fix the date fields rather than changing the backend."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Inspect and Clean BibTeX Entries",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "audit-zotero-better-bibtex-retracted-papers-missing-dois",
    "category": "citeguard",
    "title": "How to Audit Zotero Better BibTeX Exports for Retracted Papers and Missing DOIs",
    "shortTitle": "Audit Zotero Better BibTeX Exports",
    "metaDescription": "Check a Zotero Better BibTeX .bib export for retracted papers, missing DOIs, and stale arXiv preprints, then write verified metadata back without changing cite keys.",
    "directAnswer": "Zotero Better BibTeX exports stable citation keys, but the export itself does not re-check every record against current Crossref and OpenAlex retraction metadata. Export the library or collection as Better BibTeX, paste the .bib into the browser-local auditor, and review retracted, missing-DOI, and preprint-only entries. Write corrections back while preserving the Better BibTeX cite keys.",
    "steps": [
      {
        "title": "Export Better BibTeX, not a plain text bibliography",
        "detail": "Use the Better BibTeX format so citation keys and DOI fields remain machine-readable."
      },
      {
        "title": "Paste the .bib into the retraction auditor",
        "detail": "The auditor checks Crossref updated-by notices and OpenAlex retraction flags, and reports missing or unresolved DOIs."
      },
      {
        "title": "Review stale preprints separately",
        "detail": "An arXiv entry may now have a published version. Upgrade the venue and DOI without renaming the cite key."
      },
      {
        "title": "Write fixes back into Zotero or the exported file",
        "detail": "Update DOI, venue, and retraction notes, then re-export if Zotero remains the source of truth."
      }
    ],
    "beforeLabel": "Better BibTeX export fragment",
    "beforeSnippet": "@article{vaswaniAttention2017,\n  title = {Attention Is All You Need},\n  eprint = {1706.03762},\n  archivePrefix = {arXiv},\n  year = {2017}\n}",
    "afterLabel": "Audited entry, cite key preserved",
    "afterSnippet": "@inproceedings{vaswaniAttention2017,\n  title = {Attention Is All You Need},\n  booktitle = {Advances in Neural Information Processing Systems},\n  year = {2017}\n}",
    "faqs": [
      {
        "question": "Does Better BibTeX already detect retractions?",
        "answer": "Better BibTeX stabilizes keys and export format. It is not a live Crossref plus OpenAlex retraction audit of the exported file."
      },
      {
        "question": "Will cleaning the export change my cite keys?",
        "answer": "It should not. Keep the Better BibTeX key so existing \\cite{} commands continue to compile."
      },
      {
        "question": "Can I audit a large Zotero library locally?",
        "answer": "Yes. Paste the exported .bib into the browser tool. CiteGuard Pro adds in-page batch auditing for larger workflows."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Audit a Zotero BibTeX Export",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "check-pubmed-pmid-references-retractions-errata-medical",
    "category": "citeguard",
    "title": "How to Check PubMed and PMID References for Retractions Before Submission",
    "shortTitle": "Check PMID References for Retractions",
    "metaDescription": "Screen a biomedical reference list of PMIDs and DOIs for retracted articles and published errata using Crossref and OpenAlex metadata.",
    "directAnswer": "Medical journals expect authors not to cite retracted articles as valid evidence. A PMID list is not itself a retraction check. Resolve each PMID or DOI to its Crossref record and inspect updated-by relations, and check OpenAlex is_retracted. Flag retractions separately from errata or corrections, which may still be citable with a note.",
    "steps": [
      {
        "title": "Extract PMIDs and DOIs from the reference list",
        "detail": "Copy identifiers from the manuscript bibliography or from a PubMed export. Prefer DOIs when both are present."
      },
      {
        "title": "Map identifiers to Crossref and OpenAlex",
        "detail": "Look up each DOI and compare titles. Record retraction, correction, and expression-of-concern notices separately."
      },
      {
        "title": "Do not treat an erratum as a retraction",
        "detail": "An erratum corrects a paper. A retraction withdraws it. Submission checks care about that distinction."
      },
      {
        "title": "Replace or annotate flagged references",
        "detail": "Remove retracted sources unless the citation discusses the retraction itself, and keep a record of what changed."
      }
    ],
    "beforeLabel": "PMID / DOI screening list",
    "beforeSnippet": "PMID: 00000000\nDOI: 10.1000/synthetic-example\nTitle: Synthetic clinical benchmark study",
    "afterLabel": "Screening outcome",
    "afterSnippet": "DOI resolved: yes\nRetraction notice: none\nErratum: review separately before citing",
    "faqs": [
      {
        "question": "Is a PubMed record enough to prove a paper is not retracted?",
        "answer": "PubMed can show retraction notices, but metadata can lag. Cross-check Crossref update relations and OpenAlex retraction flags."
      },
      {
        "question": "Can the web auditor accept a DOI list?",
        "answer": "Yes. The BibTeX retraction auditor accepts DOI lists as well as .bib entries and checks them in the browser."
      },
      {
        "question": "Should corrected papers be deleted?",
        "answer": "Usually no. Cite the corrected version or note the correction. Delete or replace retracted papers unless you are discussing the retraction."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Screen DOIs for Retractions",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-bibtex-author-name-parsing-van-corporate-authors",
    "category": "citeguard",
    "title": "How to Fix BibTeX Author Name Parsing for van, de la, and Corporate Authors",
    "shortTitle": "Fix BibTeX Corporate and van Names",
    "metaDescription": "Stop BibTeX from abbreviating corporate authors or mis-sorting names with van, de la, and hyphens by using double braces and correct von-part order.",
    "directAnswer": "BibTeX treats the last capitalized token as a surname unless the name is protected. A corporate author such as World Health Organization can be abbreviated as if Organization were a surname. Wrap the whole organization in double braces: {{World Health Organization}}. For particles, write van der Waals, Johannes or Waals, Johannes van der so the von part stays attached to the surname.",
    "steps": [
      {
        "title": "Double-brace corporate authors",
        "detail": "Use author = {{World Health Organization}} so BibTeX does not split the organization into given name and surname."
      },
      {
        "title": "Keep particles with the surname",
        "detail": "Particles such as van, de, and de la are the von part. Place them immediately before the surname in either accepted name order."
      },
      {
        "title": "Protect hyphenated surnames",
        "detail": "Write hyphenated surnames as a single surname token, for example Garcia-Lopez, Ana, so sorting does not split them."
      },
      {
        "title": "Check Google Scholar exports",
        "detail": "Scholar exports sometimes truncate author lists or drop braces. Re-check corporate and particle names after import."
      }
    ],
    "beforeLabel": "Unprotected corporate author",
    "beforeSnippet": "author = {World Health Organization and van der Meer, Lotte}",
    "afterLabel": "Protected author field",
    "afterSnippet": "author = {{World Health Organization} and van der Meer, Lotte}",
    "faqs": [
      {
        "question": "Why does BibTeX print W. H. Organization?",
        "answer": "Without double braces, BibTeX interprets the last word as the surname and abbreviates the earlier words as initials."
      },
      {
        "question": "Should 'and' appear inside a corporate name?",
        "answer": "If the organization name itself contains and, brace the organization so BibTeX does not treat and as an author separator."
      },
      {
        "question": "Do these rules apply to biblatex?",
        "answer": "biblatex is more flexible, but double braces for corporate authors remain a safe portable convention."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Review BibTeX Author Fields",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "convert-endnote-ris-mendeley-exports-to-verified-bibtex",
    "category": "citeguard",
    "title": "How to Convert EndNote RIS and Mendeley Exports to Verified Clean BibTeX",
    "shortTitle": "Convert EndNote RIS to Clean BibTeX",
    "metaDescription": "Convert EndNote RIS or Mendeley exports into clean BibTeX without local file paths, broken page ranges, escaped characters, or missing DOIs.",
    "directAnswer": "EndNote RIS and Mendeley exports often carry local file paths, long abstracts, single hyphens in page ranges, and missing DOIs. Convert RIS to BibTeX, delete file and oversized abstract fields, change page ranges to --, and fill missing DOIs from Crossref when the title and authors match. Then audit the result for retractions before submission.",
    "steps": [
      {
        "title": "Export RIS or BibTeX from the reference manager",
        "detail": "RIS uses tags such as TY, AU, TI, DO, and SP. Convert those tags to BibTeX fields rather than pasting RIS into Overleaf."
      },
      {
        "title": "Remove local paths and oversized abstracts",
        "detail": "Delete file = {...} paths that leak local folders, and drop abstracts unless the style needs them."
      },
      {
        "title": "Normalize page ranges and dashes",
        "detail": "Use pages = {120--134}, not a single hyphen or an en dash copied from Word."
      },
      {
        "title": "Fill missing DOIs and audit the file",
        "detail": "Match title and authors against Crossref before adding a DOI, then check the cleaned file for retractions."
      }
    ],
    "beforeLabel": "Dirty export fragment",
    "beforeSnippet": "@article{sample2021,\n  title = {Synthetic Sensor Study},\n  pages = {120-134},\n  file = {C:/Users/example/paper.pdf},\n  abstract = {Long abstract omitted here...}\n}",
    "afterLabel": "Clean BibTeX",
    "afterSnippet": "@article{sample2021,\n  title = {Synthetic Sensor Study},\n  pages = {120--134},\n  doi = {10.1000/synthetic-example}\n}",
    "faqs": [
      {
        "question": "Can Overleaf compile RIS directly?",
        "answer": "No. BibTeX and biblatex expect .bib syntax. Convert RIS before adding it to the project."
      },
      {
        "question": "Why remove the file field?",
        "answer": "It can expose a local filesystem path and is unused by most bibliography styles."
      },
      {
        "question": "Should I trust a DOI guessed from a title alone?",
        "answer": "Only if the title and authors match the registry record. A close title can belong to a different paper."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Verify Converted BibTeX",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-natbib-citation-undefined-empty-bibliography-overleaf",
    "category": "citeguard",
    "title": "How to Fix natbib 'Citation Undefined' and an Empty Bibliography in Overleaf",
    "shortTitle": "Fix natbib Citation Undefined",
    "metaDescription": "Diagnose Overleaf [?] citation undefined warnings and empty natbib bibliographies caused by broken .bib syntax, style mismatches, or stale .bbl files.",
    "directAnswer": "A natbib [?] usually means the citation key was not found, the .bib file failed to parse, or the bibliography style did not run. Check for a missing comma that stops BibTeX parsing, confirm \\bibliographystyle{plainnat} or another natbib style, avoid mixing biblatex commands with natbib, match key capitalization, and clear a stale .bbl by recompiling.",
    "steps": [
      {
        "title": "Find the first BibTeX syntax error",
        "detail": "A missing comma or unmatched brace can stop parsing, so later valid entries never reach the bibliography."
      },
      {
        "title": "Match natbib with a natbib style",
        "detail": "Use a style such as plainnat. A biblatex-only setup will not process \\citep the same way."
      },
      {
        "title": "Compare citation keys exactly",
        "detail": "BibTeX keys are case-sensitive. \\citep{Smith2020} does not match smith2020."
      },
      {
        "title": "Recompile and inspect the .bbl",
        "detail": "If the .bbl is empty, BibTeX did not produce entries. Fix the log error before changing citation commands."
      }
    ],
    "beforeLabel": "Broken bibliography setup",
    "beforeSnippet": "\\usepackage{natbib}\n\\bibliographystyle{biblatex}\n\\citep{Smith2020}\n% .bib entry key is smith2020, and a previous entry is missing a comma",
    "afterLabel": "Consistent natbib setup",
    "afterSnippet": "\\usepackage{natbib}\n\\bibliographystyle{plainnat}\n\\bibliography{references}\n\\citep{smith2020}",
    "faqs": [
      {
        "question": "Why is the whole bibliography empty?",
        "answer": "One syntax error near the top of the .bib file can prevent BibTeX from reading later entries, leaving the bibliography empty."
      },
      {
        "question": "Can I use \\printbibliography with natbib?",
        "answer": "\\printbibliography belongs to biblatex. With natbib, use \\bibliography{...}."
      },
      {
        "question": "Does a citation warning always mean the paper is missing?",
        "answer": "No. The entry may exist but be unreadable because of syntax, or the key may differ only by capitalization."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Check BibTeX Entries Before Recompiling",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "batch-verify-word-apa-ieee-reference-lists-fake-dois",
    "category": "citeguard",
    "title": "How to Batch-Verify Word APA and IEEE Reference Lists for Fake DOIs",
    "shortTitle": "Verify Word APA/IEEE Lists for Fake DOIs",
    "metaDescription": "Check a Microsoft Word APA or IEEE reference list for AI-hallucinated DOIs and retracted papers without installing LaTeX.",
    "directAnswer": "Word reference lists in APA or IEEE style can still contain invented DOIs. You do not need LaTeX to check them. Copy the DOI strings, or the reference titles if DOIs are missing, paste that list into the browser-local BibTeX and DOI auditor, and review unresolved DOIs, title mismatches, and retraction flags. Then correct the Word reference list.",
    "steps": [
      {
        "title": "Copy DOIs from the Word reference list",
        "detail": "Select the bibliography and extract DOI strings. If a reference has no DOI, copy its title instead."
      },
      {
        "title": "Paste the DOI or title list into the auditor",
        "detail": "The free auditor accepts a plain DOI list, so Word authors can check references without a .bib file."
      },
      {
        "title": "Review fake, mismatched, and retracted results",
        "detail": "Treat a 404 DOI as unresolved. Treat a resolved DOI whose title differs from the Word reference as a mismatch."
      },
      {
        "title": "Correct the Word list",
        "detail": "Replace bad DOIs with verified ones, or remove references that cannot be matched to a real publication."
      }
    ],
    "beforeLabel": "Word IEEE-style reference",
    "beforeSnippet": "[1] A. Example, \"Synthetic benchmark study,\" IEEE Trans. Example, 2022, doi: 10.5555/missing-doi.",
    "afterLabel": "After DOI audit",
    "afterSnippet": "Result: DOI not found in Crossref\nAction: locate the real publication or remove the reference before submission.",
    "faqs": [
      {
        "question": "Do I need a .bib file to check a Word bibliography?",
        "answer": "No. Paste the DOI list or titles into the auditor. BibTeX is optional."
      },
      {
        "question": "Does APA versus IEEE formatting affect the check?",
        "answer": "No. The audit uses identifiers and titles, not the citation style."
      },
      {
        "question": "Can this detect retracted papers as well as fake DOIs?",
        "answer": "Yes. After a DOI resolves, the auditor checks retraction metadata from Crossref and OpenAlex."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Check Word Reference DOIs",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "upgrade-biorxiv-medrxiv-preprints-to-published-journal-bibtex",
    "category": "citeguard",
    "title": "How to Upgrade bioRxiv and medRxiv Preprints to Published Journal BibTeX",
    "shortTitle": "Upgrade bioRxiv & medRxiv BibTeX",
    "metaDescription": "Check whether bioRxiv or medRxiv preprints in a BibTeX file have published journal versions, and update DOIs while preserving citation keys.",
    "directAnswer": "bioRxiv and medRxiv preprints commonly use DOI prefix 10.1101/. Crossref can record a relation from the preprint to a later journal article. Look up the preprint DOI, follow the published-version relation when present, and replace the preprint entry with the journal BibTeX while keeping the original citation key. If no published relation exists, keep the preprint and label it as such.",
    "steps": [
      {
        "title": "Find 10.1101 preprint DOIs",
        "detail": "Search the .bib file for bioRxiv or medRxiv and for DOI prefix 10.1101/."
      },
      {
        "title": "Check Crossref relations for a published version",
        "detail": "Inspect relation fields such as is-preprint-of. Confirm the linked record is a journal article, not another preprint copy."
      },
      {
        "title": "Confirm title and author agreement",
        "detail": "A related record should match the preprint title and authors before you replace the entry."
      },
      {
        "title": "Preserve the citation key",
        "detail": "Update entry type, journal, year, pages, and DOI, but keep the original key so \\cite{} commands still compile."
      }
    ],
    "beforeLabel": "Preprint BibTeX",
    "beforeSnippet": "@article{chen2021preprint,\n  title = {Synthetic Cell Imaging Preprint},\n  journal = {bioRxiv},\n  doi = {10.1101/2021.01.01.000000},\n  year = {2021}\n}",
    "afterLabel": "Published journal BibTeX, same key",
    "afterSnippet": "@article{chen2021preprint,\n  title = {Synthetic Cell Imaging Preprint},\n  journal = {Example Journal of Imaging},\n  doi = {10.1000/synthetic-published},\n  year = {2022}\n}",
    "faqs": [
      {
        "question": "Is this the same as upgrading arXiv citations?",
        "answer": "The goal is similar, but bioRxiv and medRxiv use 10.1101 DOIs and Crossref preprint relations rather than arXiv identifiers."
      },
      {
        "question": "What if the preprint was never published?",
        "answer": "Keep the preprint citation and identify it as a preprint. Do not invent a journal DOI."
      },
      {
        "question": "Will the arXiv upgrader handle every bioRxiv DOI?",
        "answer": "The arXiv upgrader is built around arXiv IDs. For bioRxiv and medRxiv, start from the 10.1101 DOI and Crossref relations."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Audit Preprint BibTeX Entries",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  },
  {
    "slug": "fix-duplicate-doi-urls-hyperref-overflow-bibtex",
    "category": "citeguard",
    "title": "How to Fix Duplicate https://doi.org URLs and Hyperref Overflow in BibTeX",
    "shortTitle": "Fix Duplicate DOI URLs in BibTeX",
    "metaDescription": "Fix doubled https://doi.org/https://doi.org/ links and long DOI URLs that overflow the bibliography margin in LaTeX.",
    "directAnswer": "If doi = {https://doi.org/10.xxxx/...} is stored as a full URL, some styles prepend https://doi.org/ again and print a doubled link. Store only the DOI, such as 10.xxxx/.... If a long URL still overflows the right margin, load \\usepackage{xurl} so hyperref can break the URL. Clean the .bib field first; line-breaking alone does not remove a duplicated prefix.",
    "steps": [
      {
        "title": "Find doi fields that contain a URL",
        "detail": "Search for doi = {https://doi.org/ and for already doubled prefixes."
      },
      {
        "title": "Store the bare DOI",
        "detail": "Replace the field with doi = {10.xxxx/suffix}. Let the bibliography style add the resolver prefix once."
      },
      {
        "title": "Remove a duplicated url field if it repeats the DOI",
        "detail": "If both doi and url contain the same resolver link, keep the bare DOI and drop the redundant URL when the style prints DOIs."
      },
      {
        "title": "Allow long URLs to break",
        "detail": "Add \\usepackage{xurl} before or with hyperref support so remaining long links can break across lines."
      }
    ],
    "beforeLabel": "Doubled DOI URL",
    "beforeSnippet": "doi = {https://doi.org/10.1000/synthetic-example}\n% rendered as https://doi.org/https://doi.org/10.1000/synthetic-example",
    "afterLabel": "Bare DOI",
    "afterSnippet": "doi = {10.1000/synthetic-example}\n% preamble: \\usepackage{xurl}",
    "faqs": [
      {
        "question": "Why does the bibliography show https://doi.org twice?",
        "answer": "The style adds the DOI resolver prefix, and the field already contained that prefix."
      },
      {
        "question": "Does xurl fix the duplicated prefix?",
        "answer": "No. xurl only helps long URLs break across lines. Remove the extra prefix from the doi field."
      },
      {
        "question": "Should doi.org links use http or https?",
        "answer": "If a style prints the link, https://doi.org/ is the current resolver form. The .bib doi field itself should still be the bare identifier."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Clean BibTeX DOI Fields",
    "extensionKey": "citeguard",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26"
  }
];
