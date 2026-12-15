/**
 * Copy lint (CLAUDE.md §5.2 and §6): fails on banned words and phrases, emoji, "→" in copy
 * and middle-dot meta strings. Run with `pnpm lint:copy` (also part of `pnpm lint`).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIRS = ["content", "app", "components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".md", ".mdx", ".json"]);
const SKIP_DIRS = new Set(["node_modules", ".next", ".git"]);

/** Banned words and phrases, matched case-insensitively on word boundaries. */
const BANNED: { label: string; pattern: string }[] = [
  { label: "revolutionise", pattern: "revolutioni[sz](?:e|es|ed|ing)" },
  { label: "seamless", pattern: "seamless(?:ly)?" },
  { label: "unlock", pattern: "unlock(?:s|ed|ing)?" },
  { label: "supercharge", pattern: "supercharg(?:e|es|ed|ing)" },
  { label: "elevate", pattern: "elevat(?:e|es|ed|ing)" },
  { label: "empower", pattern: "empower(?:s|ed|ing|ment)?" },
  { label: "cutting-edge", pattern: "cutting[- ]edge" },
  { label: "next-gen", pattern: "next[- ]gen(?:eration)?" },
  { label: "game-changer", pattern: "game[- ]chang(?:er|ers|ing)" },
  { label: "leverage", pattern: "leverag(?:e|es|ed|ing)" },
  { label: "robust", pattern: "robust(?:ly|ness)?" },
  { label: "all-in-one solution", pattern: "all[- ]in[- ]one solutions?" },
  { label: "take it to the next level", pattern: "take (?:it|your \\w+) to the next level" },
  { label: "effortless", pattern: "effortless(?:ly)?" },
  { label: "streamline", pattern: "streamlin(?:e|es|ed|ing)" },
  { label: "world-class", pattern: "world[- ]class" },
  { label: "in today's fast-paced world", pattern: "in today['’]s fast[- ]paced world" },
  { label: "say goodbye to", pattern: "say goodbye to" },
  { label: "look no further", pattern: "look no further" },
];

const bannedRegex = new RegExp(`\\b(?:${BANNED.map((b) => b.pattern).join("|")})\\b`, "gi");

/** Pictographic characters that are fine in UI: ©, ®, ™, ✓, ✔, ↔ and the like. */
const ALLOWED_PICTOGRAPHS = new Set(["©", "®", "™", "✓", "✔", "↔", "↕", "‼", "⁉"]);
const emojiRegex = /\p{Extended_Pictographic}/gu;

interface Hit {
  file: string;
  line: number;
  rule: string;
  text: string;
}

function walk(dir: string, out: string[] = []): string[] {
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of names) {
    if (SKIP_DIRS.has(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (EXTENSIONS.has(path.extname(name))) out.push(full);
  }
  return out;
}

/** Removes comment-only lines and trailing `//` comments (not inside URLs like https://). */
function stripComment(text: string): string {
  const trimmed = text.trim();
  if (/^(\/\/|\/\*|\*|\{\/\*)/.test(trimmed)) return "";
  return text.replace(/(^|[^:])\/\/.*$/, "$1");
}

function checkFile(file: string): Hit[] {
  const hits: Hit[] = [];
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((text, i) => {
    const line = i + 1;
    for (const match of text.matchAll(bannedRegex)) {
      hits.push({ file: rel, line, rule: `banned word "${match[0]}"`, text });
    }
    for (const match of text.matchAll(emojiRegex)) {
      if (!ALLOWED_PICTOGRAPHS.has(match[0])) hits.push({ file: rel, line, rule: `emoji "${match[0]}"`, text });
    }
    // Arrows and middle dots are only a problem in copy, so code comments are skipped.
    const code = stripComment(text);
    if (code.includes("→")) hits.push({ file: rel, line, rule: 'arrow "→" in copy', text });
    if (/\S · \S/.test(code)) hits.push({ file: rel, line, rule: 'middle-dot meta string " · "', text });
  });
  return hits;
}

const files = DIRS.flatMap((d) => walk(path.join(ROOT, d)));
const hits = files.flatMap(checkFile);

if (hits.length) {
  for (const hit of hits) {
    console.error(`${hit.file}:${hit.line}  ${hit.rule}\n    ${hit.text.trim().slice(0, 160)}`);
  }
  console.error(
    `\nCopy check failed: ${hits.length} issue${hits.length === 1 ? "" : "s"} in ${new Set(hits.map((h) => h.file)).size} file(s).`,
  );
  process.exit(1);
}

console.log(`Copy check passed: ${files.length} files, no banned words or emoji.`);
