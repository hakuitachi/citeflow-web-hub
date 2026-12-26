export interface GuideStep {
  title: string;
  detail: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuidePage {
  slug: string;
  category: "citeguard" | "texclip";
  title: string;
  shortTitle: string;
  metaDescription: string;
  directAnswer: string;
  readTime: string;
  updatedAt: string;
  steps: GuideStep[];
  beforeLabel: string;
  beforeSnippet: string;
  afterLabel: string;
  afterSnippet: string;
  faqs: GuideFaq[];
  toolPath: "/tools/bibtex-retraction-auditor" | "/tools/ai-latex-word-cleaner" | "/tools/csv-to-latex-booktabs" | "/tools/arxiv-bibtex-upgrader";
  toolLabel: string;
  extensionKey: "citeguard" | "texclip";
}
