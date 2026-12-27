import type { GuidePage } from "./guide-types";

export const BIBTEX_GUIDES_V2: GuidePage[] = [
  {
    "slug": "fix-ieeetran-bibtex-title-capitalization-ieee-conferences",
    "category": "citeguard",
    "title": "How to Fix IEEEtran BibTeX Uppercase and Lowercase Title Mangling for IEEE Conferences",
    "shortTitle": "Fix IEEEtran BibTeX Title Capitalization",
    "metaDescription": "Stop IEEEtran.bst from lowercasing acronyms like IEEE, GPU, ResNet, and LiDAR in your conference bibliography with targeted brace protection.",
    "directAnswer": "IEEEtran.bst automatically forces all non-initial words in article and inproceedings titles to sentence case, turning 'IEEE', 'ResNet-50', 'LiDAR', and 'Transformers' into 'ieee', 'resnet-50', 'lidar', and 'transformers'. Wrap only proper nouns, acronyms, and model names in single braces—e.g. {IEEE}, {ResNet-50}, {LiDAR}—instead of double-bracing the entire title so IEEEtran can still format sentence case cleanly.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Avoid double-bracing the entire title field",
        "detail": "Wrapping the whole title in {{...}} freezes Title Case and violates IEEE Transactions and conference house style, which requires sentence case for paper titles."
      },
      {
        "title": "Protect acronyms, chemical symbols, and proper nouns individually",
        "detail": "Surround tokens like {IEEE}, {GPT-4}, {FPGA}, {BERT}, {COVID-19}, and author-named methods ({Bayesian}, {Fourier}, {Kalman}) in single curly braces."
      },
      {
        "title": "Check subtitle capitalization after colons",
        "detail": "IEEEtran does not always capitalize the first word after a colon unless it is braced. Wrap the first word after ':' when IEEE style requires it."
      },
      {
        "title": "Batch-protect acronyms across your .bib file",
        "detail": "Paste your bibliography into the BibTeX Auditor or run CiteGuard in Overleaf to auto-brace technical acronyms without breaking sentence case."
      }
    ],
    "beforeLabel": "Broken IEEEtran rendering (lowercased acronyms)",
    "beforeSnippet": "@inproceedings{zhang2025lidar,\n  title = {Real-Time 3D LiDAR Odometry on Embedded FPGA Using ResNet and Kalman Filtering},\n  author = {Zhang, Wei and Patel, Maya},\n  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},\n  year = {2025}\n}\n% IEEEtran renders: \"Real-time 3d lidar odometry on embedded fpga using resnet and kalman filtering\"",
    "afterLabel": "Clean IEEEtran-safe BibTeX with targeted braces",
    "afterSnippet": "@inproceedings{zhang2025lidar,\n  title = {Real-Time {3D} {LiDAR} Odometry on Embedded {FPGA} Using {ResNet} and {Kalman} Filtering},\n  author = {Zhang, Wei and Patel, Maya},\n  booktitle = {Proceedings of the {IEEE/CVF} Conference on Computer Vision and Pattern Recognition ({CVPR})},\n  year = {2025},\n  doi = {10.1109/CVPR52734.2025.00412}\n}",
    "faqs": [
      {
        "question": "Why does IEEEtran lowercase my journal or booktitle acronyms too?",
        "answer": "Some BibTeX styles only preserve case in booktitle/journal if acronyms are braced, and custom conference .bst variants also apply change.case$ to booktitle. Bracing {IEEE}, {CVPR}, and {ICRA} guarantees consistent rendering."
      },
      {
        "question": "Does bracing individual words break kerning in LaTeX?",
        "answer": "Bracing a whole word such as {Bayesian} rather than a single letter ({B}ayesian) preserves proper LaTeX kerning and hyphenation."
      },
      {
        "question": "Can CiteGuard auto-fix IEEEtran title casing for an entire .bib file?",
        "answer": "Yes. Both the free CiteFlow BibTeX Auditor and the CiteGuard browser extension detect unprotected uppercase acronyms and apply targeted single-word braces locally in your browser."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Auto-Fix IEEEtran Casing in BibTeX Auditor",
    "extensionKey": "citeguard"
  },
  {
    "slug": "batch-upgrade-arxiv-preprints-to-neurips-icml-iclr-cvpr-bibtex",
    "category": "citeguard",
    "title": "How to Batch Upgrade arXiv Preprints to Published NeurIPS, ICML, ICLR, and CVPR BibTeX Entries",
    "shortTitle": "Upgrade arXiv Preprints to NeurIPS/ICML/CVPR",
    "metaDescription": "Replace stale arXiv preprint citations with peer-reviewed NeurIPS, ICML, ICLR, and CVPR conference BibTeX entries in bulk using OpenAlex and Crossref.",
    "directAnswer": "Reviewers at top ML and vision venues frequently flag bibliographies packed with outdated arXiv preprints for papers that were later accepted at NeurIPS, ICML, ICLR, or CVPR. Paste your .bib file into the browser-local BibTeX Auditor to match every arXiv ID against Crossref and OpenAlex and replace stale @misc/@article preprint records with official @inproceedings conference citations while keeping your existing \\cite{} keys.",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Identify all arXiv entries in your bibliography",
        "detail": "Search your .bib file for eprint, archivePrefix = {arXiv}, or journal = {arXiv preprint arXiv:...}. Many papers posted in 2023-2025 now have official proceedings records."
      },
      {
        "title": "Query OpenAlex & Crossref by arXiv ID and canonical title",
        "detail": "OpenAlex links arXiv preprint records to their peer-reviewed venue version (NeurIPS, ICML, ICLR, CVPR, ACL, EMNLP) even when the DOI was newly minted by PMLR or IEEE."
      },
      {
        "title": "Keep the exact BibTeX citation key unchanged",
        "detail": "Retain your original key (e.g., vaswani2017attention or liu2024llava) so none of your \\cite{} commands in main.tex break during compilation."
      },
      {
        "title": "Swap @misc to @inproceedings with venue, pages, and DOI",
        "detail": "Verify that booktitle, year, pages, and doi reflect the camera-ready proceedings rather than the initial preprint upload year."
      }
    ],
    "beforeLabel": "Stale arXiv preprint entry",
    "beforeSnippet": "@article{chen2024sparse,\n  title = {Sparse Attention Routing for Long-Context Reasoning},\n  author = {Chen, Lin and Rossi, Marco},\n  journal = {arXiv preprint arXiv:2402.11842},\n  year = {2024}\n}",
    "afterLabel": "Upgraded peer-reviewed conference BibTeX (same key)",
    "afterSnippet": "@inproceedings{chen2024sparse,\n  title = {Sparse Attention Routing for Long-Context Reasoning},\n  author = {Chen, Lin and Rossi, Marco},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  volume = {37},\n  pages = {14210--14225},\n  year = {2024},\n  doi = {10.5555/3737916.3738401}\n}",
    "faqs": [
      {
        "question": "What if an arXiv paper was accepted at ICLR via OpenReview and has no Crossref DOI?",
        "answer": "OpenAlex indexes OpenReview proceedings and PMLR volumes directly, so matching by normalized title + author list catches ICLR and ICML camera-ready records even without a Crossref DOI."
      },
      {
        "question": "Should I update the year if the arXiv preprint was 2024 but CVPR published it in 2025?",
        "answer": "Yes. Always cite the peer-reviewed publication year (2025) and keep your original citation key unchanged so you do not have to edit every \\cite{} macro."
      },
      {
        "question": "Can I upgrade 50+ arXiv entries in one click inside Overleaf?",
        "answer": "Yes. CiteGuard Pro ($15 lifetime) scans your entire Overleaf .bib tab locally and upgrades every published arXiv preprint in a single batch."
      }
    ],
    "toolPath": "/tools/arxiv-bibtex-upgrader",
    "toolLabel": "Open Batch arXiv to Published BibTeX Upgrader",
    "extensionKey": "citeguard"
  },
  {
    "slug": "find-remove-retracted-references-overleaf-before-peer-review",
    "category": "citeguard",
    "title": "How to Find and Remove Retracted References in an Overleaf Project Before Peer Review",
    "shortTitle": "Remove Retracted References in Overleaf",
    "metaDescription": "Audit every .bib file in your Overleaf project for retracted papers before journal submission without uploading your unpublished manuscript to third-party servers.",
    "directAnswer": "To find retracted references in Overleaf before peer review, open your project's .bib file, copy its contents into a browser-local Crossref + OpenAlex retraction checker (or run CiteGuard directly on the Overleaf tab), and inspect every entry flagged with is_retracted: true or a Crossref Retraction update-to notice. Replace or remove cited retracted works and re-verify your prose claims before exporting the submission PDF. If that Overleaf project also contains tables exported from Excel or Google Sheets, see [how to convert Excel and Google Sheets tables to LaTeX booktabs for Overleaf](/guides/export-excel-csv-tables-to-latex-booktabs-overleaf).",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Locate all .bib files referenced in your Overleaf project",
        "detail": "Check main.tex for \\bibliography{refs,appendix_refs} or \\addbibresource{...} so secondary chapter bibliographies are not skipped."
      },
      {
        "title": "Run a Crossref + OpenAlex retraction scan",
        "detail": "Paste the .bib contents into the CiteFlow BibTeX Retraction Auditor. Every DOI is checked in real time against Crossref update-to notices and OpenAlex is_retracted flags."
      },
      {
        "title": "Inspect entries that lack a DOI field",
        "detail": "Google Scholar exports often omit DOIs. Resolve missing DOIs by title search first so retracted papers cannot hide behind DOI-less entries."
      },
      {
        "title": "Audit the surrounding paragraph in main.tex",
        "detail": "Do not merely delete the \\cite{} key—verify whether the claim it supported is still backed by a non-retracted peer-reviewed source."
      }
    ],
    "beforeLabel": "Overleaf .bib containing a silently retracted paper",
    "beforeSnippet": "@article{legacy2021biomarker,\n  title = {High-Throughput Biomarker Screening via Deep Spectral Networks},\n  author = {Miller, A. and Khan, R.},\n  journal = {Journal of Applied Diagnostics},\n  year = {2021},\n  doi = {10.1000/retracted.example.2021}\n}",
    "afterLabel": "Audit report flagging retraction before submission",
    "afterSnippet": "% [CITEGUARD AUDIT] STATUS: RETRACTED (OpenAlex is_retracted=true; Crossref Retraction Notice 2023-09-14)\n% Action: Removed retracted citation legacy2021biomarker and replaced claim with verified replication study:\n@article{sato2024spectral,\n  title = {Reproducible Spectral Biomarker Validation Across Multi-Center Cohorts},\n  author = {Sato, Kenji and Alvarez, Elena},\n  journal = {IEEE Transactions on Biomedical Engineering},\n  year = {2024},\n  doi = {10.1109/TBME.2024.3381204}\n}",
    "faqs": [
      {
        "question": "Does Overleaf automatically warn me if I cite a retracted paper?",
        "answer": "No. Overleaf checks LaTeX and BibTeX syntax only; it does not query Crossref Retraction Watch or OpenAlex retraction databases."
      },
      {
        "question": "What if I intentionally cite a retracted paper as an example of flawed methodology?",
        "answer": "Keep the citation only if you explicitly label it as retracted in the manuscript text and also cite the official retraction notice per ICMJE and COPE guidelines."
      },
      {
        "question": "Will auditing my Overleaf bibliography leak my unpublished paper?",
        "answer": "Not with CiteFlow or CiteGuard. Only public DOIs and citation titles are queried directly from your browser to public Crossref and OpenAlex APIs—your manuscript text never leaves your device."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Audit Your Overleaf .bib for Retractions",
    "extensionKey": "citeguard"
  },
  {
    "slug": "detect-fake-pubmed-crossref-citations-gpt4-claude-perplexity",
    "category": "citeguard",
    "title": "How to Detect Fake and Hallucinated PubMed and Crossref Citations from GPT-4, Claude, and Perplexity",
    "shortTitle": "Detect Fake PubMed & Crossref AI Citations",
    "metaDescription": "Catch fabricated PMIDs, synthetic DOIs, and author-title mashups generated by GPT-4, Claude, or Perplexity before submitting a biomedical or engineering paper.",
    "directAnswer": "LLMs routinely fabricate plausible PubMed IDs, Crossref DOIs, and author-year combinations—or attach a real DOI from Paper A to a synthesized title for Paper B. To catch fake citations reliably, run two-factor verification: (1) confirm the DOI resolves with HTTP 200 in Crossref/OpenAlex, and (2) verify that the returned canonical title and first author match your BibTeX entry above an 85% token-similarity threshold.",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Treat every LLM-output bibliography as unverified",
        "detail": "Even web-grounded models can blend two search snippets into a hybrid paper title with a mismatched journal volume or wrong publication year."
      },
      {
        "title": "Check DOI existence AND title-author alignment",
        "detail": "A resolving DOI is not enough: LLMs often reuse a famous paper's real DOI on an invented title. Compare the API's canonical title against your BibTeX title."
      },
      {
        "title": "Cross-check PMIDs against PubMed / OpenAlex metadata",
        "detail": "For biomedical manuscripts, verify that the PMID, DOI, journal ISSN, and publication year all point to the exact same indexed article."
      },
      {
        "title": "Replace unverified entries with canonical API BibTeX",
        "detail": "Use the BibTeX Auditor to flag 404 DOIs and title mismatches in red, then export verified BibTeX directly from Crossref/OpenAlex."
      }
    ],
    "beforeLabel": "Hallucinated LLM citation (real prefix, fake suffix + mashed title)",
    "beforeSnippet": "@article{doe2024llmmed,\n  title = {Autonomous Clinical Triage with Multimodal Foundation Models},\n  author = {Smith, J. and Lee, K. and Brown, M.},\n  journal = {Nature Medicine},\n  volume = {30},\n  pages = {112--124},\n  year = {2024},\n  doi = {10.1038/s41591-024-09999-1}\n}",
    "afterLabel": "Flagged by two-factor DOI + title similarity check",
    "afterSnippet": "% [CITEGUARD AUDIT] STATUS: HALLUCINATED / NOT FOUND\n% Crossref HTTP 404 for DOI 10.1038/s41591-024-09999-1\n% OpenAlex title search similarity: 0.31 (< 0.85 threshold)\n% Action: Delete fabricated citation and verify primary source in PubMed or Google Scholar.",
    "faqs": [
      {
        "question": "Can Perplexity still produce hallucinated BibTeX fields?",
        "answer": "Yes. While Perplexity links real web pages, asking it to format a BibTeX block often causes it to guess volume, issue, page numbers, or DOI suffixes that were not on the landing page."
      },
      {
        "question": "Why do journals desk-reject papers over a single fake citation?",
        "answer": "Publishers now run automated DOI verification during intake screening. A fabricated reference triggers immediate integrity flags and can result in desk rejection or an ethics inquiry."
      },
      {
        "question": "How fast can I verify 40 AI-assisted references?",
        "answer": "Paste the entire .bib file into the free CiteFlow BibTeX Auditor; it checks all DOIs and title similarities in parallel right in your browser in under 10 seconds."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Verify AI Citations Against Crossref & OpenAlex",
    "extensionKey": "citeguard"
  },
  {
    "slug": "fix-bibtex-empty-year-missing-journal-undefined-control-sequence-overleaf",
    "category": "citeguard",
    "title": "How to Fix BibTeX 'Empty year', 'Missing journal', and 'Undefined control sequence' Warnings in Overleaf",
    "shortTitle": "Fix Overleaf BibTeX Compilation Warnings",
    "metaDescription": "Resolve the three most common Overleaf BibTeX and Biber warnings—Empty year, Missing journal in @article, and Undefined control sequence—in minutes.",
    "directAnswer": "Overleaf's 'Empty year' and 'Missing journal' warnings happen when an entry uses the wrong BibTeX type (such as @article for a preprint or conference paper without a journal field) or omits required metadata. 'Undefined control sequence' inside a .bbl file almost always comes from unescaped LaTeX macros (\\&, \\_, \\%) or raw URLs containing underscores without the url/hyperref package.",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Match entry types to required BibTeX fields",
        "detail": "Use @inproceedings (requires booktitle + year) for conferences, @article (requires journal + year) for journals, and @misc (with howpublished or eprint) for web pages and preprints."
      },
      {
        "title": "Escape reserved LaTeX characters in titles and notes",
        "detail": "Replace raw &, %, #, and _ inside title, journal, and publisher fields with \\&, \\%, \\#, and \\_. Leave underscores unescaped only inside url = {...} or doi = {...} when using hyperref."
      },
      {
        "title": "Inspect the generated .bbl file for macro errors",
        "detail": "In Overleaf, click 'Logs and output files' -> 'Other logs and files' -> output.bbl to pinpoint the exact BibTeX entry causing Undefined control sequence."
      },
      {
        "title": "Validate and clean your .bib file before re-compiling",
        "detail": "Run the bibliography through the BibTeX Auditor to auto-fill missing year/journal metadata from Crossref and flag malformed syntax."
      }
    ],
    "beforeLabel": "Triggering 3 Overleaf BibTeX warnings at once",
    "beforeSnippet": "@article{wang2025edge,\n  title = {Low-Power AI & 100% Local Inference on MCU_v2},\n  author = {Wang, Tao},\n  booktitle = {IEEE Edge Computing Symposium}\n}",
    "afterLabel": "Zero-warning Overleaf BibTeX entry",
    "afterSnippet": "@inproceedings{wang2025edge,\n  title = {Low-Power {AI} \\& 100\\% Local Inference on {MCU\\_v2}},\n  author = {Wang, Tao},\n  booktitle = {Proceedings of the {IEEE} Edge Computing Symposium},\n  year = {2025},\n  doi = {10.1109/EDGE.2025.00018}\n}",
    "faqs": [
      {
        "question": "Why does Overleaf say 'Undefined control sequence' on a DOI containing an underscore?",
        "answer": "Old BibTeX styles print the doi field as plain text instead of wrapping it in \\url{}. Load \\usepackage{url} or \\usepackage{hyperref} in your preamble, or switch to a modern style like IEEEtran or biblatex."
      },
      {
        "question": "Should I ignore 'Warning--empty pages' in BibTeX?",
        "answer": "For online-only journals with article numbers (e.g., Nature Communications or IEEE Access), populate pages = {1--12} or eid = {104215} so the bibliography passes publisher XML checks."
      },
      {
        "question": "Does CiteFlow fix missing year and journal fields automatically?",
        "answer": "Yes. When a DOI or matching title exists in Crossref/OpenAlex, the BibTeX Auditor surfaces the canonical year, venue, and volume so you can repair incomplete entries immediately."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Check & Clean Your .bib File",
    "extensionKey": "citeguard"
  },
  {
    "slug": "convert-google-scholar-semantic-scholar-bibtex-springer-lncs-elsevier",
    "category": "citeguard",
    "title": "How to Convert Google Scholar and Semantic Scholar BibTeX into Clean Springer LNCS and Elsevier Format",
    "shortTitle": "Clean Scholar BibTeX for Springer & Elsevier",
    "metaDescription": "Fix incomplete Google Scholar and Semantic Scholar BibTeX exports so they compile cleanly with Springer splncs04.bst and Elsevier elsarticle-num.bst.",
    "directAnswer": "Google Scholar and Semantic Scholar BibTeX exports routinely omit DOIs, abbreviate conference names inconsistently, and strip publisher/page fields required by Springer LNCS (splncs04.bst) and Elsevier (elsarticle-num.bst). Resolve each entry against Crossref to restore the canonical DOI, full pages, and publisher, then normalize author names to 'Last, First' and brace acronyms.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Restore missing DOI and page ranges via Crossref",
        "detail": "Springer splncs04.bst prints DOIs automatically when present, and Elsevier production teams require DOIs for reference linking."
      },
      {
        "title": "Normalize booktitle for Springer LNCS vs Elsevier",
        "detail": "Use standard proceedings titles (e.g., Proceedings of MICCAI 2024, LNCS, vol. 15001) and include publisher = {Springer} for LNCS compliance."
      },
      {
        "title": "Fix truncated author lists ('and others')",
        "detail": "Google Scholar truncates papers with many authors to 'and others' or drops middle initials. Pull the complete author roster from Crossref/OpenAlex."
      },
      {
        "title": "Export clean .bib and test with splncs04 or elsarticle-num",
        "detail": "Run the cleaned .bib through Overleaf once and confirm zero '?' citations and properly linked DOIs in the compiled PDF."
      }
    ],
    "beforeLabel": "Raw Google Scholar export (missing DOI, pages, publisher)",
    "beforeSnippet": "@inproceedings{kim2024graph,\n  title={Graph neural networks for protein folding},\n  author={Kim, S and others},\n  booktitle={MICCAI},\n  year={2024}\n}",
    "afterLabel": "Clean Springer LNCS / Elsevier-ready BibTeX",
    "afterSnippet": "@inproceedings{kim2024graph,\n  title = {Graph Neural Networks for Protein Folding},\n  author = {Kim, Seo-Jun and Alvarez, Sofia and Park, Minho},\n  booktitle = {Medical Image Computing and Computer Assisted Intervention ({MICCAI} 2024)},\n  series = {Lecture Notes in Computer Science},\n  volume = {15001},\n  pages = {214--224},\n  publisher = {Springer},\n  year = {2024},\n  doi = {10.1007/978-3-031-72083-3_21}\n}",
    "faqs": [
      {
        "question": "Why does splncs04.bst print all author first names as initials?",
        "answer": "That is Springer LNCS house style. Always store full first and last names in your .bib file so splncs04.bst or elsarticle-num.bst can abbreviate them consistently without losing disambiguation."
      },
      {
        "question": "Does Semantic Scholar include DOIs more reliably than Google Scholar?",
        "answer": "Usually yes, but Semantic Scholar still mixes arXiv DOIs (10.48550/arXiv.*) with journal DOIs. Always audit to prefer the published journal/proceedings DOI."
      },
      {
        "question": "Can CiteGuard extract clean BibTeX directly on Google Scholar search pages?",
        "answer": "Yes. CiteGuard injects a 1-click verified BibTeX button on Google Scholar, arXiv, and IEEE Xplore that pulls canonical Crossref metadata instead of raw Scholar stubs."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Normalize Scholar BibTeX in Browser",
    "extensionKey": "citeguard"
  },
  {
    "slug": "check-paper-corrected-expression-of-concern-withdrawn-arxiv",
    "category": "citeguard",
    "title": "How to Check if a Paper Was Corrected, Had an Expression of Concern, or Was Withdrawn on arXiv",
    "shortTitle": "Check Corrections, Concerns & arXiv Withdrawals",
    "metaDescription": "Go beyond basic retraction checks: detect Crossref corrigenda, editorial expressions of concern, and silent arXiv withdrawals before citing a study.",
    "directAnswer": "A paper does not have to be fully retracted to invalidate a claim you cite: publishers issue Corrections (Errata/Corrigenda) and Editorial Expressions of Concern via Crossref 'update-to' metadata, while arXiv authors withdraw preprints by posting a new version whose comment starts with 'Withdrawn'. Check both Crossref update-to relations and the latest arXiv version metadata before relying on key baseline numbers.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Inspect Crossref update-to and updated-by relations",
        "detail": "Crossref links corrigenda, errata, and expressions of concern directly to the original DOI via the updated-by array, even when the original article PDF still downloads."
      },
      {
        "title": "Check arXiv version history for silent withdrawals",
        "detail": "An arXiv v1 citation can look normal in your .bib file while v2 or v3 was replaced with 'This paper has been withdrawn by the authors due to a proof error.'"
      },
      {
        "title": "Verify whether corrected tables or equations affect your baseline",
        "detail": "If a cited paper published a corrigendum updating Table 2 metrics, cite both the original paper and the correction or update your comparison table accordingly."
      },
      {
        "title": "Automate pre-submission screening for your entire reference list",
        "detail": "Run your bibliography through the BibTeX Auditor before every major revision so newly posted notices are caught automatically."
      }
    ],
    "beforeLabel": "Unchecked citation to an arXiv v1 preprint",
    "beforeSnippet": "@misc{garcia2024proof,\n  title = {Sub-Quadratic Bounds for Non-Convex Matrix Completion},\n  author = {Garcia, Elena},\n  eprint = {2405.08821v1},\n  archivePrefix = {arXiv},\n  year = {2024}\n}",
    "afterLabel": "Audit check flagging withdrawal / corrigendum status",
    "afterSnippet": "% [CITEGUARD AUDIT] NOTICE: Check latest arXiv version (v2 comment: \"Withdrawn due to gap in Lemma 3\")\n% Crossref updated-by check: 0 peer-reviewed journal record found.\n% Action: Do not cite withdrawn proof as an established theorem.",
    "faqs": [
      {
        "question": "What is an Editorial Expression of Concern (EoC)?",
        "answer": "An Expression of Concern is a formal notice issued by a journal editor when an integrity or reproducibility investigation is underway but not yet concluded into a final retraction."
      },
      {
        "question": "Are arXiv withdrawals included in Retraction Watch?",
        "answer": "Not always. Retraction Watch focuses primarily on peer-reviewed journals and conferences, so checking arXiv's latest version metadata is essential for preprint-heavy fields like ML and physics."
      },
      {
        "question": "Does CiteFlow check both Crossref and OpenAlex?",
        "answer": "Yes. Queries run in parallel against Crossref and OpenAlex directly from your browser so retractions and update notices are surfaced immediately."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Screen Your References for Notices",
    "extensionKey": "citeguard"
  },
  {
    "slug": "clean-unicode-accents-ampersand-percent-escaping-errors-bib-files",
    "category": "citeguard",
    "title": "How to Clean Special Unicode Characters, Accents, and & / % Escaping Errors in .bib Files",
    "shortTitle": "Clean Unicode & Escaping Errors in .bib",
    "metaDescription": "Fix pdflatex BibTeX crashes caused by smart quotes, non-breaking spaces, Greek Unicode letters, and unescaped & or % characters in .bib files.",
    "directAnswer": "Traditional BibTeX (bibtex8/pdflatex) fails or produces garbled glyphs when a .bib file contains invisible non-breaking spaces (U+00A0), curly quotes, en-dashes, unescaped '&' or '%', or raw Greek Unicode characters copied from web pages. Normalize punctuation to ASCII, escape &, %, #, and _, and convert accented characters or switch to Biber + UTF-8 (\\usepackage[utf8]{inputenc}).",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Strip invisible Unicode whitespace and smart quotes",
        "detail": "Replace U+00A0 (NBSP), zero-width spaces (U+200B), and curly quotes with plain ASCII spaces and straight quotes or LaTeX double-backtick quotes."
      },
      {
        "title": "Escape reserved LaTeX metacharacters",
        "detail": "Convert unescaped '&' to '\\&' (especially in journal names like 'Computers & Security' or 'IEEE Transactions on Systems, Man, and Cybernetics') and '%' to '\\%'."
      },
      {
        "title": "Convert raw Unicode math symbols in titles",
        "detail": "Replace copied Unicode symbols like α, β, μ, ≥, or × in paper titles with math-mode LaTeX ($\\alpha$, $\\beta$, $\\mu$, $\\ge$, $\\times$)."
      },
      {
        "title": "Standardize accented author names",
        "detail": "If your publisher requires legacy BibTeX rather than Biber, encode diacritics safely such as {\\\"u}, {\\'e}, and {\\c{c}}."
      }
    ],
    "beforeLabel": "Dirty .bib copied from a publisher webpage",
    "beforeSnippet": "@article{muller2024alpha,\n  title = {α-Divergence & 95% Confidence Bounds in “Zero-Shot” Learning},\n  author = {Müller, Björn and Lefèvre, Chloé},\n  journal = {Computers & Security},\n  pages = {102–118},\n  year = {2024}\n}",
    "afterLabel": "Clean, pdflatex-safe BibTeX",
    "afterSnippet": "@article{muller2024alpha,\n  title = {$\\alpha$-Divergence \\& 95\\% Confidence Bounds in ``Zero-Shot'' Learning},\n  author = {M{\\\"u}ller, Bj{\\\"o}rn and Lef{\\'e}vre, Chlo{\\'e}},\n  journal = {Computers \\& Security},\n  pages = {102--118},\n  year = {2024}\n}",
    "faqs": [
      {
        "question": "Why does an unescaped '%' in a BibTeX title break compilation?",
        "answer": "LaTeX treats '%' as the start of a comment, swallowing the rest of the title and the closing brace '}' in the generated .bbl file."
      },
      {
        "question": "Why do I get 'Misplaced alignment tab character &' in my bibliography?",
        "answer": "Inside LaTeX, '&' is a table column separator. Any journal or title containing '&' (such as 'Computers & Graphics') must be written as '\\&'."
      },
      {
        "question": "Should I use single hyphens or double hyphens for page ranges?",
        "answer": "Always use double ASCII hyphens (pages = {102--118}) rather than a raw Unicode en-dash so BibTeX formats the en-dash cleanly across all engines."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Sanitize Your .bib File Locally",
    "extensionKey": "citeguard"
  },
  {
    "slug": "merge-duplicate-bib-entries-overleaf-chapters-preserve-cite-keys",
    "category": "citeguard",
    "title": "How to Merge Duplicate .bib Entries Across Multiple Overleaf Chapters Without Breaking \\cite{} Keys",
    "shortTitle": "Merge Duplicate .bib Entries Safely",
    "metaDescription": "Deduplicate repeated papers across multi-author Overleaf .bib files while preserving every existing \\cite{} command in your LaTeX chapters.",
    "directAnswer": "When co-authors merge chapter bibliographies in Overleaf, the same paper often appears under two different keys (e.g., he2016resnet and he2016deep), producing duplicate numbered references in the final PDF. Deduplicate by matching normalized DOI and title, keep the richest canonical entry, and either run a safe search-and-replace on the secondary \\cite{} key or add a BibLaTeX ids = {legacy_key} alias so zero citations break.",
    "readTime": "4 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Concatenate all chapter .bib files into one audit buffer",
        "detail": "Combine refs_intro.bib, refs_method.bib, and refs_exp.bib into a single master bibliography before checking duplicates."
      },
      {
        "title": "Detect both exact key collisions and same-DOI duplicates",
        "detail": "BibTeX throws an error on identical keys, but silently prints the same paper twice if co-authors used two different keys for the same DOI."
      },
      {
        "title": "Keep the entry with the most complete verified metadata",
        "detail": "Prefer the peer-reviewed journal/proceedings record with a verified DOI over an older arXiv stub or incomplete Google Scholar export."
      },
      {
        "title": "Preserve compatibility with existing \\cite{} commands",
        "detail": "If you use biblatex/biber, add ids = {old_key} to the canonical entry so both keys resolve to the same reference number. For classic BibTeX, replace old_key across .tex files."
      }
    ],
    "beforeLabel": "Two keys citing the exact same paper across chapters",
    "beforeSnippet": "@inproceedings{he2016deep,\n  title = {Deep Residual Learning for Image Recognition},\n  author = {He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},\n  booktitle = {CVPR},\n  year = {2016}\n}\n@inproceedings{he2016resnet,\n  title = {Deep Residual Learning for Image Recognition},\n  author = {He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},\n  booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)},\n  pages = {770--778},\n  year = {2016},\n  doi = {10.1109/CVPR.2016.90}\n}",
    "afterLabel": "Single canonical entry (with biblatex alias or unified key)",
    "afterSnippet": "@inproceedings{he2016resnet,\n  ids = {he2016deep},\n  title = {Deep Residual Learning for Image Recognition},\n  author = {He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},\n  booktitle = {Proceedings of the {IEEE} Conference on Computer Vision and Pattern Recognition ({CVPR})},\n  pages = {770--778},\n  year = {2016},\n  doi = {10.1109/CVPR.2016.90}\n}",
    "faqs": [
      {
        "question": "Does the BibLaTeX 'ids' field work with classic IEEEtran BibTeX?",
        "answer": "No—'ids' is a Biber/biblatex feature. If you compile with classic BibTeX (IEEEtran, ACM, Springer splncs04), run a quick project-wide search-and-replace in Overleaf to unify the duplicate key."
      },
      {
        "question": "How do I catch duplicates when one copy has a DOI and the other does not?",
        "answer": "Normalize titles to lowercase alphanumeric tokens and compare them alongside the first author's surname and publication year. CiteFlow flags both duplicate keys and duplicate normalized titles."
      },
      {
        "question": "Can CiteGuard merge duplicates inside my Overleaf tab?",
        "answer": "Yes. CiteGuard Pro highlights duplicate keys and same-DOI entries in one pass and exports a single deduplicated master.bib locally."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Detect Duplicate .bib Entries Now",
    "extensionKey": "citeguard"
  },
  {
    "slug": "audit-phd-thesis-bibliography-100-references-offline-zero-upload",
    "category": "citeguard",
    "title": "How to Audit a PhD Thesis Bibliography (100+ References) Offline With Zero Manuscript Upload",
    "shortTitle": "Audit a 100+ Reference PhD Thesis Locally",
    "metaDescription": "Verify 100 to 400 PhD dissertation references for retractions, fake DOIs, duplicates, and formatting errors directly in your browser without uploading your thesis.",
    "directAnswer": "PhD dissertations routinely accumulate 150-400 references over 4-5 years, making retracted papers, stale arXiv preprints, and duplicate keys almost inevitable. To audit a large thesis bibliography without uploading unpublished chapters to any cloud server, run a browser-local BibTeX audit that parses your .bib file in memory and sends only public DOIs to Crossref and OpenAlex.",
    "readTime": "5 min read",
    "updatedAt": "2026-12-26",
    "steps": [
      {
        "title": "Export or copy your master thesis.bib file",
        "detail": "Keep your .tex chapters completely local; you only need the .bib file to verify reference integrity."
      },
      {
        "title": "Run a local batch scan for retractions and 404 DOIs",
        "detail": "Use CiteGuard Pro (or chunk 50 entries at a time in the free CiteFlow Web Auditor) to screen every DOI against Crossref and OpenAlex directly from your browser."
      },
      {
        "title": "Upgrade 3-5 year old arXiv preprints to published venues",
        "detail": "Many arXiv papers cited in year 1 of a PhD have since appeared in IEEE Transactions, Nature sub-journals, or top ML conferences."
      },
      {
        "title": "Normalize casing, encoding, and duplicate keys before binding",
        "detail": "Fix unprotected acronyms, unescaped '&' characters, and duplicate entries so your final thesis PDF passes university library formatting checks on the first try."
      }
    ],
    "beforeLabel": "Typical 5-year PhD thesis.bib risk profile",
    "beforeSnippet": "% 248 entries across 6 chapters\n% - 2 papers retracted since 2022\n% - 19 arXiv preprints now published in peer-reviewed journals\n% - 7 duplicate entries under different co-author keys\n% - 14 unprotected acronyms (IEEE, LiDAR, FPGA, CNN)",
    "afterLabel": "Post-audit clean thesis.bib summary",
    "afterSnippet": "% [CITEGUARD BATCH AUDIT COMPLETE — 100% LOCAL EXECUTION]\n% 241 unique verified entries | 0 retractions | 0 broken DOIs\n% 19 arXiv entries upgraded to published journal/conference DOIs\n% 0 manuscript text uploaded to any third-party backend",
    "faqs": [
      {
        "question": "Why shouldn't I upload my PhD thesis PDF to a random free web checker?",
        "answer": "Many cloud PDF checkers store uploaded manuscripts on third-party servers or use them for model training, which can conflict with embargo policies, patent filings, or sponsor NDAs."
      },
      {
        "question": "How long does it take to audit 250 references in the browser?",
        "answer": "Because CiteGuard batches public Crossref and OpenAlex lookups concurrently in your browser, auditing 200-300 references typically completes in under 30 seconds."
      },
      {
        "question": "Does the $15 CiteGuard Pro lifetime license cover unlimited thesis audits?",
        "answer": "Yes. A single $15 one-time Creem License Key unlocks unlimited bulk audits, arXiv upgrades, and Overleaf integration permanently with no recurring subscription."
      }
    ],
    "toolPath": "/tools/bibtex-retraction-auditor",
    "toolLabel": "Start Free Thesis Bibliography Audit",
    "extensionKey": "citeguard"
  }
];
