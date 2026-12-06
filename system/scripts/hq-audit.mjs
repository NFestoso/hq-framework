#!/usr/bin/env node
// HQ reference audit. Local only, no network, no AI.
// Checks that paths named in HQ, in linked repos' Claude files and in memory dirs exist, that every
// system/repos.json entry is sound, that memory [[links]] resolve, that proposals.md holds no closed items,
// and that CLAUDE.md files stay under budget. Writes system/state/audit.json (gitignored).
// Run: node system/scripts/hq-audit.mjs [--json] [--quiet]
// Always exits 0. Read the "N problem(s)" line or --json count for the result.
import { existsSync, readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname, resolve, relative, basename } from "node:path";
import { homedir } from "node:os";
import { HQ_ROOT, loadRepos } from "./hq-lib.mjs";

// Absolute paths under the home folder (/Users/you on macOS, /home/you on Linux) or ~/.
const HOME = homedir().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const CLAUDE_MD_BUDGET = 200;
// Dated logs record history, so old paths there are not errors.
const SKIP_DIRS = new Set([".git", "node_modules", "journal", "research", "knowledge", "_raw", "private", "state", "dist", "public", "examples", "docs"]);
const SKIP_FILES = /(^|\/)((status|decisions|changelog|proposals-archive|tasks)\.md|repos(\.example)?\.json)$/; // the registry is checked in step 2
const TEXT = /\.(md|json|mjs|js|sh|plist)$/;

const ignore = (() => {
  try { return readFileSync(join(HQ_ROOT, "system", "audit-ignore.txt"), "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")); }
  catch { return []; }
})();

function walk(dir, out = []) {
  let names = [];
  try { names = readdirSync(dir); } catch { return out; }
  for (const n of names) {
    const p = join(dir, n);
    let st; try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) { if (!SKIP_DIRS.has(n) && !n.startsWith(".") || n === ".claude") walk(p, out); }
    else if (TEXT.test(n)) out.push(p);
  }
  return out;
}

const expand = (p) => p.replace(/^~(?=\/)/, homedir());
const clean = (p) => p.replace(/[.,:;!?)\]}>'"`*]+$/, "");
const skipPath = (p) => /[<>*${}]|\.\.\.|…|YYYY|<slug>/.test(p) || p.length < 4;

// Path-like strings. Backticked spans may hold spaces. A bare ~/ or home-folder token is tried as is,
// then extended word by word along its line (paths with spaces), so each entry is a candidate list.
function pathsIn(text) {
  const out = [];
  for (const m of text.matchAll(new RegExp(`\`((?:~|${HOME})/[^\`\n]+)\``, "g"))) {
    const t = m[1].trim();
    out.push([t, clean(t), clean(t.split(/\s+(?=-)/)[0]), clean(t.split(" ")[0])]);
  }
  const noTicks = text.replace(/`[^`\n]*`/g, " ");
  for (const m of noTicks.matchAll(new RegExp(`(?:^|[\\s("'=])((?:~|${HOME})/[^\\n"'<>|]*)`, "gm"))) {
    const words = m[1].split(" ");
    const cands = [];
    for (let i = 1; i <= Math.min(words.length, 14); i++) cands.push(clean(words.slice(0, i).join(" ").replace(/[,;]+$/, "")));
    out.push(cands);
  }
  return out.filter((c) => c[0].startsWith("~/") || c[0].startsWith(homedir() + "/"));
}

const problems = [];
const add = (kind, file, detail) => {
  const where = file ? file.replace(homedir(), "~") : "";
  if (ignore.some((s) => `${where} ${detail}`.includes(s))) return;
  problems.push({ kind, file: where, detail });
};

function checkFile(file) {
  let text; try { text = readFileSync(file, "utf8"); } catch { return; }
  for (const c of pathsIn(text)) {
    if (skipPath(c[0]) && skipPath(c[c.length - 1])) continue;
    if (!c.some((p) => existsSync(expand(p)) || existsSync(expand(p.replace(/\)$/, ""))))) add("broken-path", file, c[0]);
  }
  if (file.endsWith(".md")) {
    for (const m of text.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
      const t = m[1];
      if (/^(https?:|mailto:|file:)/.test(t) || skipPath(t)) continue;
      if (!existsSync(resolve(dirname(file), decodeURIComponent(t)))) add("broken-link", file, t);
    }
  }
}

// 1. HQ files
const hqFiles = walk(HQ_ROOT).filter((f) => !SKIP_FILES.test(relative(HQ_ROOT, f)));
hqFiles.forEach(checkFile);

// 2. Registry and linked repos
const repos = loadRepos();
if (!repos.length) add("registry", "system/repos.json", "missing or empty (run node setup/install.mjs)");
const memDirs = new Set();
for (const r of repos) {
  if (!existsSync(r.path)) { add("registry", "system/repos.json", `${r.name}: path ${r.path} missing`); continue; }
  // A memory dir appears only after Claude saves its first memory there, so a missing one is not a problem.
  if (r.memory && existsSync(r.memory)) memDirs.add(r.memory);
  if (r.name === "hq") continue;
  if (r.linkFile) {
    const lf = join(r.path, r.linkFile);
    if (!existsSync(lf)) add("unlinked", lf, `${r.name}: ${r.linkFile} missing`);
    else if (r.venture && !new RegExp(`Business context:.*ventures/${r.venture}`).test(readFileSync(lf, "utf8")))
      add("unlinked", lf, `${r.name}: no "Business context" line for ventures/${r.venture}`);
  }
  if (r.venture && !existsSync(join(HQ_ROOT, "ventures", r.venture))) add("registry", "system/repos.json", `${r.name}: ventures/${r.venture} missing`);
  if (r.template) continue;
  const cm = join(r.path, "CLAUDE.md");
  if (existsSync(cm)) checkFile(cm);
  const dot = join(r.path, ".claude");
  if (existsSync(dot)) walk(dot).forEach(checkFile);
}

// 3. Memory dirs: paths, [[links]], MEMORY.md index
for (const d of memDirs) {
  const files = readdirSync(d).filter((f) => f.endsWith(".md"));
  const names = new Set();
  for (const f of files) {
    const m = readFileSync(join(d, f), "utf8").match(/^name:\s*(.+)$/m);
    names.add(f.replace(/\.md$/, "")); if (m) names.add(m[1].trim());
  }
  for (const f of files) {
    const p = join(d, f);
    checkFile(p);
    const text = readFileSync(p, "utf8");
    for (const m of text.matchAll(/\[\[([^\]]+)\]\]/g)) if (!names.has(m[1])) add("memory-link", p, `[[${m[1]}]] has no memory`);
  }
  const idx = join(d, "MEMORY.md");
  if (existsSync(idx)) {
    const listed = new Set([...readFileSync(idx, "utf8").matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => m[1]));
    for (const f of files) if (f !== "MEMORY.md" && !listed.has(f)) add("memory-index", idx, `${f} not listed`);
    for (const f of listed) if (!files.includes(f)) add("memory-index", idx, `${f} listed but missing`);
  }
}

// 4. proposals.md holds open items only
try {
  const s = readFileSync(join(HQ_ROOT, "system", "proposals.md"), "utf8");
  for (const b of s.split(/\n(?=## \d+\.)/).slice(1)) {
    const num = b.match(/^## (\d+)/)[1];
    const st = (b.match(/Status[^\n]*/) || [""])[0];
    if (/applied|rejected|withdrawn/i.test(st) && !/wait|partly|not started|pending/i.test(st)) add("closed-proposal", "system/proposals.md", `#${num} is closed, move to archive`);
  }
} catch {}

// 5. CLAUDE.md budgets
for (const r of repos) {
  const cm = join(r.path, "CLAUDE.md");
  if (!existsSync(cm)) continue;
  const n = readFileSync(cm, "utf8").split("\n").length;
  if (n > CLAUDE_MD_BUDGET) add("budget", cm, `${n} lines > ${CLAUDE_MD_BUDGET}`);
}

const report = { at: new Date().toISOString(), scanned: hqFiles.length, count: problems.length, problems };
try {
  mkdirSync(join(HQ_ROOT, "system", "state"), { recursive: true });
  writeFileSync(join(HQ_ROOT, "system", "state", "audit.json"), JSON.stringify(report, null, 2) + "\n");
} catch {}

if (process.argv.includes("--json")) console.log(JSON.stringify(report, null, 2));
else if (!process.argv.includes("--quiet")) {
  console.log(`hq-audit: ${problems.length} problem(s), ${hqFiles.length} HQ files scanned`);
  for (const p of problems) console.log(`- ${p.kind}  ${p.file}  ${p.detail}`);
}
process.exit(0);
