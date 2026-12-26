# CiteFlow Tools — Free Browser-Local Academic Micro-Tools & 60 Guides

[![Live Site](https://img.shields.io/badge/Live-citeflow--web--hub.vercel.app-0f766e?style=flat-square)](https://citeflow-web-hub.vercel.app)
[![Zero Backend](https://img.shields.io/badge/Privacy-100%25%20Browser--Local-1e293b?style=flat-square)](https://citeflow-web-hub.vercel.app)

![CiteFlow Tools Live Walkthrough](assets/demo.gif)

Zero-backend Next.js App Router hub uniting **4 free, no-login browser-local academic micro-tools** and **60 technical troubleshooting guides** alongside the **CiteGuard** and **TeXClip** browser extensions:

## Free Browser-Local Micro-Tools (No Login, Zero Server Uploads)

- [**BibTeX & DOI Retraction Auditor**](https://citeflow-web-hub.vercel.app/tools/bibtex-retraction-auditor) — Audit `.bib` files against live **Crossref** and **OpenAlex** APIs to catch retracted papers, AI-hallucinated 404 DOIs, metadata mismatches, and missing acronym braces.
- [**AI Chat LaTeX → Word (OMML) & Clean `.tex` Cleaner**](https://citeflow-web-hub.vercel.app/tools/ai-latex-word-cleaner) — Convert raw ChatGPT, Claude, DeepSeek, and Perplexity math (`\( ... \)`, `\[ ... \]`) and Markdown tables into editable Microsoft Word (`.docx` OMML), Overleaf-ready `.tex` (`booktabs`), and Obsidian Markdown.
- [**CSV / Excel / Markdown → LaTeX Booktabs Generator**](https://citeflow-web-hub.vercel.app/tools/csv-to-latex-booktabs) — Generate publication-ready NeurIPS, IEEE (`table*`), and ICML/ICLR `booktabs` + `siunitx` tables with automatic per-column best-value bolding and second-best underlining.
- [**Batch arXiv → Published BibTeX Upgrader**](https://citeflow-web-hub.vercel.app/tools/arxiv-bibtex-upgrader) — Paste arXiv IDs, URLs, or `.bib` entries to resolve peer-reviewed CVPR, NeurIPS, ICLR, ICML, and IEEE versions directly in your browser via OpenAlex + Crossref.

## Companion Extensions & Guides

- [**60 Troubleshooting Guides**](https://citeflow-web-hub.vercel.app/guides) — Statically pre-rendered AEO/SEO guides with `FAQPage`, `HowTo`, and `SoftwareApplication` JSON-LD.
- [**CiteGuard Extension**](https://github.com/hakuitachi/citeguard) — One-click BibTeX auditing & retraction checking on Google Scholar, arXiv, IEEE Xplore, PubMed, and Overleaf.
- [**TeXClip Extension**](https://github.com/hakuitachi/texclip) — One-click ChatGPT, Claude & Perplexity export to native Word OMML (`.docx`), LaTeX (`.tex`), and Obsidian Markdown.

## Pro Checkout

- CiteGuard Pro Lifetime $15: https://www.creem.io/payment/prod_iJaDsaIoPeL5HyQDk4lAn
- CiteGuard Pro Annual $29/yr: https://www.creem.io/payment/prod_7RXT66QqYScRTTo9SjhvPE
- TeXClip Pro Lifetime $15: https://www.creem.io/payment/prod_2qJAYnWdqCOfSoBs7Z5G8l

## Local Development

```bash
pnpm install
pnpm dev
pnpm build
```
