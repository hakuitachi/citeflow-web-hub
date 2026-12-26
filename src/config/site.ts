export const SITE = {
  name: "CiteFlow Tools",
  tagline: "Zero-Backend Academic Citation & AI Typesetting Micro-Tools",
  description:
    "Free browser-local tools for researchers and engineers: audit BibTeX bibliographies for retractions and AI-hallucinated DOIs, and convert ChatGPT/Claude LaTeX equations into native Word .docx and clean .tex.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://citeflow-web-hub.vercel.app",
  contactEmail: "xiangideal@mail.grokbot.com",
  githubOrg: "https://github.com/hakuitachi",
} as const;

export const EXTENSIONS = {
  citeguard: {
    id: "citeguard",
    name: "CiteGuard",
    subtitle: "Google Scholar, arXiv, IEEE & Overleaf Citation Auditor",
    description:
      "1-click BibTeX extraction, real-time retraction detection, hallucinated DOI checks, and automatic arXiv-to-published journal upgrades directly in your browser.",
    githubUrl: "https://github.com/hakuitachi/citeguard",
    releaseUrl: "https://github.com/hakuitachi/citeguard/releases/latest",
    freeTier: "Free single-paper audit & BibTeX cleanup",
    proLifetimePrice: "$15",
    proAnnualPrice: "$29/yr",
    proFeatures: [
      "Unlimited bulk BibTeX & Overleaf project audits",
      "Real-time Crossref + OpenAlex retraction & correction alerts",
      "1-click arXiv preprint to published journal BibTeX upgrade",
      "Protected acronym casing & IEEE/ACM/APA formatter",
      "100% browser-local execution — zero manuscript upload",
    ],
    creemLifetimeUrl: process.env.NEXT_PUBLIC_CREEM_CITEGUARD_LIFETIME_URL || "https://www.creem.io/payment/prod_iJaDsaIoPeL5HyQDk4lAn",
    creemAnnualUrl: process.env.NEXT_PUBLIC_CREEM_CITEGUARD_ANNUAL_URL || "https://www.creem.io/payment/prod_7RXT66QqYScRTTo9SjhvPE",
    creemProductSlugLifetime: "citeguard-pro-lifetime",
    creemProductSlugAnnual: "citeguard-pro-annual",
  },
  texclip: {
    id: "texclip",
    name: "TeXClip",
    subtitle: "ChatGPT, Claude & Perplexity Lossless LaTeX & Word Exporter",
    description:
      "Export AI research conversations with equations, Markdown tables, and citations straight to native editable Microsoft Word (.docx), Overleaf (.tex), and Obsidian (.md).",
    githubUrl: "https://github.com/hakuitachi/texclip",
    releaseUrl: "https://github.com/hakuitachi/texclip/releases/latest",
    freeTier: "Free single-message equation & Markdown copy",
    proLifetimePrice: "$15",
    proFeatures: [
      "Full-thread export from ChatGPT, Claude & Perplexity",
      "Native editable Microsoft Word (.docx) equations — no screenshots",
      "Publication-ready LaTeX (.tex) with booktabs tables",
      "Obsidian-ready Markdown with normalized MathJax delimiters",
      "100% local in-browser conversion — zero cloud servers",
    ],
    creemLifetimeUrl: process.env.NEXT_PUBLIC_CREEM_TEXCLIP_LIFETIME_URL || "https://www.creem.io/payment/prod_2qJAYnWdqCOfSoBs7Z5G8l",
    creemProductSlugLifetime: "texclip-pro-lifetime",
  },
} as const;

export const ECOSYSTEM_TOOLS = [
  {
    name: "Draft & Ledger Academic Tools",
    href: "https://draftledger.store/tools",
    badge: "CiteCheck & LaTeX Preflight",
    description:
      "Free browser-local CiteCheck for BibTeX verification and LaTeX manuscript preflight checks before journal submission.",
  },
  {
    name: "LabBench Index",
    href: "https://labbench-index.vercel.app",
    badge: "110+ Verified AI & MCP Tools",
    description:
      "Curated directory of 110+ verified AI, MCP, and developer tools for academic researchers and engineers.",
  },
] as const;
