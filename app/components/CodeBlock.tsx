interface Token {
  type:
    | "keyword"
    | "string"
    | "comment"
    | "number"
    | "identifier"
    | "punctuation"
    | "whitespace";
  value: string;
}

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "class",
  "import",
  "export",
  "from",
  "new",
  "this",
  "async",
  "await",
  "typeof",
  "interface",
  "type",
  "extends",
  "private",
  "public",
  "static",
  "readonly",
  "def",
  "self",
  "None",
  "True",
  "False",
  "as",
  "with",
  "try",
  "except",
  "finally",
  "raise",
  "yield",
  "lambda",
  "pass",
  "in",
  "not",
  "and",
  "or",
  "is",
  "Map",
  "Set",
  "string",
  "number",
  "boolean",
  "void",
  "null",
  "undefined",
  "true",
  "false",
]);

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    if (/\s/.test(line[i])) {
      let j = i;
      while (j < line.length && /\s/.test(line[j])) j++;
      tokens.push({ type: "whitespace", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if ((line[i] === "/" && line[i + 1] === "/") || line[i] === "#") {
      tokens.push({ type: "comment", value: line.slice(i) });
      break;
    }

    if (line.slice(i, i + 3) === '"""' || line.slice(i, i + 3) === "'''") {
      const q = line.slice(i, i + 3);
      let j = i + 3;
      const end = line.indexOf(q, j);
      j = end === -1 ? line.length : end + 3;
      tokens.push({ type: "string", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
      const q = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== q) {
        if (line[j] === "\\") j++;
        j++;
      }
      j++;
      tokens.push({ type: "string", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/\d/.test(line[i])) {
      let j = i;
      while (j < line.length && /[\d.xXa-fA-F_]/.test(line[j])) j++;
      tokens.push({ type: "number", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);
      tokens.push({
        type: KEYWORDS.has(word) ? "keyword" : "identifier",
        value: word,
      });
      i = j;
      continue;
    }

    tokens.push({ type: "punctuation", value: line[i] });
    i++;
  }

  return tokens;
}

const COLORS: Record<Token["type"], string> = {
  keyword: "#6e94b2",
  string: "#e8b589",
  comment: "#606079",
  number: "#e0a363",
  identifier: "#cdcdcd",
  punctuation: "#90a0b5",
  whitespace: "",
};

export default function CodeBlock({
  code,
  filename,
}: {
  code: string;
  filename: string;
}) {
  const lines = code.split("\n");

  return (
    <div className="rounded-md border border-[#252530] overflow-hidden bg-[#141415]">
      <div className="flex items-center gap-2 px-3 py-2 bg-[#1c1c24] border-b border-[#252530] text-xs text-[#606079]">
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
        <span>{filename}</span>
      </div>

      <div className="p-3 overflow-x-auto max-h-[260px] overflow-y-auto">
        <pre className="text-xs leading-5 font-mono">
          <code>
            {lines.map((line, lineIdx) => (
              <div key={lineIdx} className="flex">
                <span className="select-none w-7 text-right pr-3 text-[#606079] shrink-0">
                  {lineIdx + 1}
                </span>
                <span>
                  {tokenizeLine(line).map((token, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        color: COLORS[token.type],
                        fontStyle:
                          token.type === "comment" ? "italic" : "normal",
                      }}
                    >
                      {token.value}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
