// Checks the start-up doc budgets (AGENTS §6) and that nothing private sits in the website repo (AGENTS §4).
// Run from the workspace: node docs/check-docs.mjs   (exit code 1 = something to fix)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n");
const bytes = (s) => Buffer.byteLength(s, "utf8");
const KB = 1024;
const problems = [];
const fix = "Move text out (history → docs/log/, decisions → docs/decisions.md, code → docs/website.md); never raise a limit without Amit's OK.";

function under(size, limit, what) {
  const line = `${what}: ${size} of ${limit} bytes`;
  if (size >= limit) problems.push(`${line}. Cut at least ${size - limit + 1}. ${fix}`);
  else console.log(`ok   ${line}`);
}

function section(doc, heading) {
  const start = doc.indexOf(`\n## ${heading}`);
  if (start === -1) { problems.push(`PROGRESS.md has no "## ${heading}" section.`); return ""; }
  const next = doc.indexOf("\n## ", start + 4);
  return doc.slice(start, next === -1 ? doc.length : next);
}

// Budgets
under(bytes(read("CLAUDE.md")) + bytes(read("AGENTS.md")), 14 * KB, "CLAUDE.md + AGENTS.md");
const progress = read("docs/PROGRESS.md");
under(bytes(progress), 10 * KB, "docs/PROGRESS.md");
under(bytes(section(progress, "Start here")), 4 * KB, "PROGRESS § Start here");
if (section(progress, "Open questions").includes("~~"))
  problems.push("PROGRESS § Open questions has crossed-out (decided) items: record them in docs/decisions.md and delete them.");

// Every project skill is named in AGENTS.md
const skillsDir = join(root, ".claude", "skills");
const agents = read("AGENTS.md");
if (existsSync(skillsDir)) {
  for (const name of readdirSync(skillsDir)) {
    if (!agents.includes(`\`${name}\``)) problems.push(`Skill "${name}" is not named in AGENTS.md.`);
  }
}

// Nothing private in the website repo (tracked files only)
const repo = join(root, "ssoi-website");
const tracked = execFileSync("git", ["-C", repo, "ls-files"], { encoding: "utf8" }).split("\n").filter(Boolean);
const privateFiles = tracked.filter((f) => /(^|\/)(CLAUDE\.md|AGENTS\.md|howto\.md|commercial\.md)$|^\.claude\//.test(f));
if (privateFiles.length) problems.push(`Private files tracked in ssoi-website: ${privateFiles.join(", ")}`);
const textFile = /\.(md|mdx|astro|ts|js|mjs|json|jsonc|yml|yaml|css|html|txt)$/i;
for (const f of tracked.filter((f) => textFile.test(f))) {
  const text = readFileSync(join(repo, f), "utf8");
  if (text.includes("🔒")) problems.push(`ssoi-website/${f} contains 🔒 (private) text.`);
}
console.log(`ok   ${tracked.length} tracked files in ssoi-website checked for private notes`);

if (problems.length) {
  console.log("\nFIX:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log("\nAll doc checks passed.");
