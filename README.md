# CiteFlow Tools — Web Micro-Tools & 20 AEO Guides Hub

Zero-backend Next.js App Router hub uniting **CiteGuard** and **TeXClip**:

- `/` — Editorial hub showcasing both free micro-tools, extensions, and Free vs. Pro pricing
- `/tools/bibtex-retraction-auditor` — Live browser-local BibTeX & DOI Retraction / Hallucination / arXiv-to-Published Auditor (Crossref + OpenAlex)
- `/tools/ai-latex-word-cleaner` — Browser-local ChatGPT / Claude / Perplexity LaTeX, Markdown & Word (`.docx` + MathML) Cleaner (KaTeX + JSZip)
- `/guides/[slug]` — 20 statically pre-rendered AEO/SEO guides with `FAQPage`, `HowTo`, and `SoftwareApplication` JSON-LD
- `/sitemap.xml` & `/robots.txt` — Full static SEO metadata

## Creem Checkout Wiring

Set these optional public environment variables in Vercel once your Creem Live products are created (with License Key enabled):

```bash
NEXT_PUBLIC_SITE_URL=https://citeflow-web-hub.vercel.app
NEXT_PUBLIC_CREEM_CITEGUARD_LIFETIME_URL=https://www.creem.io/payment/prod_...
NEXT_PUBLIC_CREEM_CITEGUARD_ANNUAL_URL=https://www.creem.io/payment/prod_...
NEXT_PUBLIC_CREEM_TEXCLIP_LIFETIME_URL=https://www.creem.io/payment/prod_...
```

## Local Development

```bash
pnpm install
pnpm dev
pnpm build
```
