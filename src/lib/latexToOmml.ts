/**
 * Pure TypeScript LaTeX -> Word OMML (<m:oMath> / <m:oMathPara>) converter.
 * Produces valid Office Math Markup Language XML so Microsoft Word opens
 * equations as 100% native editable equation objects.
 */

export function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const SYMBOLS: Record<string, string> = {
  // Lowercase Greek
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ϵ", varepsilon: "ε",
  zeta: "ζ", eta: "η", theta: "θ", vartheta: "ϑ", iota: "ι", kappa: "κ",
  lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", varpi: "ϖ",
  rho: "ρ", varrho: "ϱ", sigma: "σ", varsigma: "ς", tau: "τ", upsilon: "υ",
  phi: "ϕ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  // Uppercase Greek
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π",
  Sigma: "Σ", Upsilon: "Υ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
  // Calculus & Logic & Set theory
  partial: "∂", nabla: "∇", infty: "∞", hbar: "ℏ", ell: "ℓ", wp: "℘",
  Re: "ℜ", Im: "ℑ", aleph: "ℵ",
  forall: "∀", exists: "∃", nexists: "∄", neg: "¬", lnot: "¬",
  land: "∧", wedge: "∧", lor: "∨", vee: "∨",
  in: "∈", notin: "∉", ni: "∋", subset: "⊂", subseteq: "⊆", supset: "⊃", supseteq: "⊇",
  cup: "∪", cap: "∩", setminus: "∖", emptyset: "∅", varnothing: "∅",
  // Relations & Operators
  approx: "≈", equiv: "≡", cong: "≅", sim: "∼", simeq: "≃", propto: "∝",
  le: "≤", leq: "≤", ge: "≥", geq: "≥", ll: "≪", gg: "≫",
  ne: "≠", neq: "≠", doteq: "≐", perp: "⊥", parallel: "∥", mid: "∣",
  times: "×", cdot: "⋅", div: "÷", pm: "±", mp: "∓", ast: "∗", star: "⋆",
  circ: "∘", bullet: "•", oplus: "⊕", otimes: "⊗", odot: "⊙",
  // Arrows
  to: "→", rightarrow: "→", leftarrow: "←", leftrightarrow: "↔",
  Rightarrow: "⇒", Leftarrow: "⇐", Leftrightarrow: "⇔", iff: "⇔", implies: "⇒",
  mapsto: "↦", uparrow: "↑", downarrow: "↓",
  // Ellipsis & misc
  dots: "…", ldots: "…", cdots: "⋯", vdots: "⋮", ddots: "⋱",
  angle: "∠", triangle: "△", degree: "°", prime: "′",
  // Spacing & escaped punctuation
  quad: " ", qquad: "  ", ",": " ", ";": " ", ":": " ", "!": "", " ": " ",
  "{": "{", "}": "}", "%": "%", "&": "&", "#": "#", "_": "_", "$": "$",
};

const NARY_OPERATORS: Record<string, string> = {
  sum: "∑",
  prod: "∏",
  coprod: "∐",
  int: "∫",
  iint: "∬",
  iiint: "∭",
  oint: "∮",
  bigcup: "⋃",
  bigcap: "⋂",
  bigoplus: "⨁",
  bigotimes: "⨂",
};

const ACCENT_CHARS: Record<string, string> = {
  hat: "̂",
  widehat: "̂",
  bar: "̄",
  overline: "̄",
  vec: "⃗",
  tilde: "̃",
  widetilde: "̃",
  dot: "̇",
  ddot: "̈",
};

const NAMED_FUNCTIONS = new Set([
  "sin", "cos", "tan", "cot", "sec", "csc",
  "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh",
  "log", "ln", "exp", "lim", "limsup", "liminf",
  "max", "min", "sup", "inf", "arg", "argmin", "argmax",
  "det", "dim", "ker", "deg", "gcd", "Pr", "Tr", "rank", "softmax",
]);

const BLACKBOARD: Record<string, string> = {
  R: "ℝ", N: "ℕ", Z: "ℤ", Q: "ℚ", C: "ℂ", E: "𝔼", P: "ℙ", F: "𝔽", H: "ℍ",
};

type Token =
  | { type: "cmd"; value: string }
  | { type: "lbrace" }
  | { type: "rbrace" }
  | { type: "sub" }
  | { type: "sup" }
  | { type: "amp" }
  | { type: "newline" }
  | { type: "text"; value: string };

function tokenize(tex: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < tex.length) {
    const ch = tex[i];
    if (ch === " " || ch === "\t" || ch === "\r" || ch === "\n") {
      i++;
      continue;
    }
    if (ch === "\\") {
      if (i + 1 < tex.length && tex[i + 1] === "\\") {
        tokens.push({ type: "newline" });
        i += 2;
        continue;
      }
      if (i + 1 < tex.length && /[a-zA-Z]/.test(tex[i + 1])) {
        let j = i + 1;
        while (j < tex.length && /[a-zA-Z]/.test(tex[j])) j++;
        tokens.push({ type: "cmd", value: tex.slice(i + 1, j) });
        i = j;
        continue;
      }
      if (i + 1 < tex.length) {
        tokens.push({ type: "cmd", value: tex[i + 1] });
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    if (ch === "{") { tokens.push({ type: "lbrace" }); i++; continue; }
    if (ch === "}") { tokens.push({ type: "rbrace" }); i++; continue; }
    if (ch === "_") { tokens.push({ type: "sub" }); i++; continue; }
    if (ch === "^") { tokens.push({ type: "sup" }); i++; continue; }
    if (ch === "&") { tokens.push({ type: "amp" }); i++; continue; }
    tokens.push({ type: "text", value: ch });
    i++;
  }
  return tokens;
}

function mRun(text: string, opts?: { normal?: boolean; bold?: boolean }): string {
  if (!text) return "";
  const rPrParts: string[] = [];
  if (opts?.normal && opts?.bold) {
    rPrParts.push('<m:sty m:val="b"/>');
  } else if (opts?.normal) {
    rPrParts.push('<m:nor/><m:sty m:val="p"/>');
  } else if (opts?.bold) {
    rPrParts.push('<m:sty m:val="b"/>');
  }
  const rPr = rPrParts.length ? `<m:rPr>${rPrParts.join("")}</m:rPr>` : "";
  return `<m:r>${rPr}<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">${escapeXml(text)}</m:t></m:r>`;
}

class OmmlParser {
  private pos = 0;
  constructor(private readonly tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private next(): Token | undefined {
    return this.tokens[this.pos++];
  }

  parseSequence(stopAt?: (t: Token) => boolean): string {
    const parts: string[] = [];
    while (this.pos < this.tokens.length) {
      const t = this.peek()!;
      if (stopAt && stopAt(t)) break;
      if (t.type === "rbrace") break;
      parts.push(this.parseAtomWithScripts());
    }
    return parts.join("");
  }

  private parseGroupOrAtom(): string {
    const t = this.peek();
    if (!t) return "";
    if (t.type === "lbrace") {
      this.next();
      const inner = this.parseSequence((tk) => tk.type === "rbrace");
      if (this.peek()?.type === "rbrace") this.next();
      return inner;
    }
    return this.parseAtom();
  }

  private parseRawTextGroup(): string {
    const t = this.peek();
    if (!t) return "";
    if (t.type === "lbrace") {
      this.next();
      let out = "";
      let depth = 1;
      while (this.pos < this.tokens.length && depth > 0) {
        const tk = this.next()!;
        if (tk.type === "lbrace") { depth++; out += "{"; }
        else if (tk.type === "rbrace") { depth--; if (depth > 0) out += "}"; }
        else if (tk.type === "text") out += tk.value;
        else if (tk.type === "cmd") out += SYMBOLS[tk.value] ?? tk.value;
        else if (tk.type === "sub") out += "_";
        else if (tk.type === "sup") out += "^";
      }
      return out;
    }
    const single = this.next();
    if (!single) return "";
    if (single.type === "text") return single.value;
    if (single.type === "cmd") return SYMBOLS[single.value] ?? single.value;
    return "";
  }

  private parseAtomWithScripts(): string {
    // Check n-ary operator first (e.g. \sum_{i=1}^n x_i)
    const first = this.peek();
    if (first?.type === "cmd" && first.value in NARY_OPERATORS) {
      return this.parseNary();
    }

    const base = this.parseAtom();
    if (!base) return "";

    let sub: string | null = null;
    let sup: string | null = null;

    while (true) {
      const next = this.peek();
      if (next?.type === "sub" && sub === null) {
        this.next();
        sub = this.parseGroupOrAtom();
      } else if (next?.type === "sup" && sup === null) {
        this.next();
        sup = this.parseGroupOrAtom();
      } else {
        break;
      }
    }

    if (sub !== null && sup !== null) {
      return `<m:sSubSup><m:e>${base}</m:e><m:sub>${sub}</m:sub><m:sup>${sup}</m:sup></m:sSubSup>`;
    }
    if (sub !== null) {
      return `<m:sSub><m:e>${base}</m:e><m:sub>${sub}</m:sub></m:sSub>`;
    }
    if (sup !== null) {
      return `<m:sSup><m:e>${base}</m:e><m:sup>${sup}</m:sup></m:sSup>`;
    }
    return base;
  }

  private parseNary(): string {
    const cmd = this.next() as { type: "cmd"; value: string };
    const chr = NARY_OPERATORS[cmd.value];
    let sub: string | null = null;
    let sup: string | null = null;

    while (true) {
      const next = this.peek();
      if (next?.type === "sub" && sub === null) {
        this.next();
        sub = this.parseGroupOrAtom();
      } else if (next?.type === "sup" && sup === null) {
        this.next();
        sup = this.parseGroupOrAtom();
      } else {
        break;
      }
    }

    // Grab the immediate integrand / summand atom (keep empty if end of expression)
    let expr = "";
    const after = this.peek();
    if (after && after.type !== "rbrace" && after.type !== "amp" && after.type !== "newline") {
      expr = this.parseAtomWithScripts();
    }

    const subHide = sub === null ? '<m:subHide m:val="1"/>' : "";
    const supHide = sup === null ? '<m:supHide m:val="1"/>' : "";
    return (
      `<m:nary><m:naryPr><m:chr m:val="${escapeXml(chr)}"/><m:limLoc m:val="undOvr"/>${subHide}${supHide}</m:naryPr>` +
      `<m:sub>${sub ?? ""}</m:sub><m:sup>${sup ?? ""}</m:sup><m:e>${expr}</m:e></m:nary>`
    );
  }

  private parseDelimiterChar(): string {
    const tk = this.next();
    if (!tk) return "";
    if (tk.type === "text") return tk.value === "." ? "" : tk.value;
    if (tk.type === "cmd") {
      if (tk.value === "{" || tk.value === "lbrace") return "{";
      if (tk.value === "}" || tk.value === "rbrace") return "}";
      if (tk.value === "langle") return "⟨";
      if (tk.value === "rangle") return "⟩";
      if (tk.value === "vert" || tk.value === "|") return "|";
      if (tk.value === "Vert") return "‖";
      if (tk.value === "lfloor") return "⌊";
      if (tk.value === "rfloor") return "⌋";
      if (tk.value === "lceil") return "⌈";
      if (tk.value === "rceil") return "⌉";
      return SYMBOLS[tk.value] ?? "";
    }
    return "";
  }

  private parseMatrix(env: string): string {
    const rows: string[][] = [];
    let currentRow: string[] = [];

    while (this.pos < this.tokens.length) {
      const cell = this.parseSequence(
        (tk) =>
          tk.type === "amp" ||
          tk.type === "newline" ||
          (tk.type === "cmd" && tk.value === "end")
      );
      currentRow.push(cell);

      const sep = this.peek();
      if (!sep) break;
      if (sep.type === "amp") {
        this.next();
        continue;
      }
      if (sep.type === "newline") {
        this.next();
        rows.push(currentRow);
        currentRow = [];
        continue;
      }
      if (sep.type === "cmd" && sep.value === "end") {
        this.next();
        this.parseRawTextGroup(); // consume {env}
        break;
      }
    }
    if (currentRow.length > 0 && !(currentRow.length === 1 && currentRow[0] === "")) {
      rows.push(currentRow);
    }

    const mrXml = rows
      .map((r) => `<m:mr>${r.map((c) => `<m:e>${c}</m:e>`).join("")}</m:mr>`)
      .join("");
    const matrixXml = `<m:m>${mrXml}</m:m>`;

    const brackets: Record<string, [string, string]> = {
      pmatrix: ["(", ")"],
      bmatrix: ["[", "]"],
      Bmatrix: ["{", "}"],
      vmatrix: ["|", "|"],
      Vmatrix: ["‖", "‖"],
      cases: ["{", ""],
    };

    if (env in brackets) {
      const [beg, end] = brackets[env];
      return `<m:d><m:dPr><m:begChr m:val="${escapeXml(beg)}"/><m:endChr m:val="${escapeXml(end)}"/></m:dPr><m:e>${matrixXml}</m:e></m:d>`;
    }
    return matrixXml;
  }

  private parseAtom(): string {
    const t = this.next();
    if (!t) return "";

    if (t.type === "lbrace") {
      const inner = this.parseSequence((tk) => tk.type === "rbrace");
      if (this.peek()?.type === "rbrace") this.next();
      return inner;
    }

    if (t.type === "text") {
      return mRun(t.value);
    }

    if (t.type === "amp" || t.type === "newline") {
      return mRun(" ");
    }

    if (t.type === "cmd") {
      const cmd = t.value;

      // Fractions
      if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
        const num = this.parseGroupOrAtom();
        const den = this.parseGroupOrAtom();
        return `<m:f><m:num>${num}</m:num><m:den>${den}</m:den></m:f>`;
      }

      if (cmd === "binom" || cmd === "dbinom") {
        const num = this.parseGroupOrAtom();
        const den = this.parseGroupOrAtom();
        return `<m:d><m:dPr><m:begChr m:val="("/><m:endChr m:val=")"/></m:dPr><m:e><m:f><m:fPr><m:type m:val="noBar"/></m:fPr><m:num>${num}</m:num><m:den>${den}</m:den></m:f></m:e></m:d>`;
      }

      // Square / nth roots
      if (cmd === "sqrt") {
        let deg = "";
        if (this.peek()?.type === "text" && (this.peek() as { type: "text"; value: string }).value === "[") {
          this.next();
          deg = this.parseSequence((tk) => tk.type === "text" && tk.value === "]");
          if (this.peek()?.type === "text" && (this.peek() as { type: "text"; value: string }).value === "]") {
            this.next();
          }
        }
        const body = this.parseGroupOrAtom();
        const radPr = deg ? "" : '<m:radPr><m:degHide m:val="1"/></m:radPr>';
        return `<m:rad>${radPr}<m:deg>${deg}</m:deg><m:e>${body}</m:e></m:rad>`;
      }

      // Delimiters \left ... \right
      if (cmd === "left") {
        const beg = this.parseDelimiterChar();
        const inner = this.parseSequence((tk) => tk.type === "cmd" && tk.value === "right");
        let end = "";
        if (this.peek()?.type === "cmd" && (this.peek() as { type: "cmd"; value: string }).value === "right") {
          this.next();
          end = this.parseDelimiterChar();
        }
        return `<m:d><m:dPr><m:begChr m:val="${escapeXml(beg)}"/><m:endChr m:val="${escapeXml(end)}"/></m:dPr><m:e>${inner}</m:e></m:d>`;
      }

      // Environments \begin{pmatrix} ... \end{pmatrix}
      if (cmd === "begin") {
        const env = this.parseRawTextGroup().trim();
        return this.parseMatrix(env);
      }

      // Accents
      if (cmd in ACCENT_CHARS) {
        const body = this.parseGroupOrAtom();
        return `<m:acc><m:accPr><m:chr m:val="${ACCENT_CHARS[cmd]}"/></m:accPr><m:e>${body}</m:e></m:acc>`;
      }

      // Text / upright / bold / blackboard styles
      if (cmd === "text" || cmd === "textrm" || cmd === "mathrm" || cmd === "operatorname") {
        const txt = this.parseRawTextGroup();
        return mRun(txt, { normal: true });
      }
      if (cmd === "mathbf" || cmd === "textbf" || cmd === "boldsymbol" || cmd === "bm") {
        const txt = this.parseRawTextGroup();
        return mRun(txt, { bold: true });
      }
      if (cmd === "mathbb") {
        const txt = this.parseRawTextGroup();
        const mapped = txt.split("").map((c) => BLACKBOARD[c] ?? c).join("");
        return mRun(mapped, { normal: true });
      }
      if (cmd === "mathcal" || cmd === "mathscr" || cmd === "mathit") {
        return this.parseGroupOrAtom();
      }

      // Ignore pure layout commands
      if (cmd === "displaystyle" || cmd === "textstyle" || cmd === "limits" || cmd === "nolimits" || cmd === "big" || cmd === "Big" || cmd === "bigg" || cmd === "Bigg") {
        return "";
      }

      // Named functions (sin, cos, lim, softmax...)
      if (NAMED_FUNCTIONS.has(cmd)) {
        return mRun(cmd, { normal: true });
      }

      // Known symbols & Greek letters
      if (cmd in SYMBOLS) {
        return mRun(SYMBOLS[cmd]);
      }

      // Fallback: emit command text cleanly
      return mRun(cmd, { normal: true });
    }

    return "";
  }
}

export function latexToOmmlInline(tex: string): string {
  const tokens = tokenize(tex.trim());
  const parser = new OmmlParser(tokens);
  const inner = parser.parseSequence();
  return `<m:oMath>${inner || mRun(tex.trim())}</m:oMath>`;
}

export function latexToOmmlPara(tex: string): string {
  return `<m:oMathPara>${latexToOmmlInline(tex)}</m:oMathPara>`;
}
