#!/usr/bin/env node
// Friction signals from Claude Code transcripts, for /retro. Local only, no network, no AI.
// Reads ~/.claude/projects/*/*.jsonl (every Claude Code project, main sessions only) for the last N days and writes
// COUNTS ONLY to system/state/retro-signals.json (gitignored). Never writes message text.
// Run: node system/scripts/transcript-mine.mjs [--days 7] [--json]
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { HQ_ROOT, git, loadRepos } from "./hq-lib.mjs";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const DAYS = Number(arg("--days", 7));
const since = Date.now() - DAYS * 864e5;
const ROOT = join(homedir(), ".claude", "projects");
const HOME_SLUG = homedir().replace(/[^A-Za-z0-9]/g, "-");

const BUCKETS = {
  approval: /^(y|ya|yes|yep|yeah|approve[ds]?|ok(ay)?|go|go ahead|do it|proceed|sure|confirm(ed)?|continue|next|looks good|lgtm|ship it|ya approve|yes approve)\b[\s.!,]*(and |, )?(commit|merge|deploy|approve|go)?[\s.!]*$/i,
  commit: /\b(commit|merge|push|ship it|open a pr|make a pr)\b/i,
  handoff: /^(done|ok done|applied|finished|it'?s enabled|ok its enabled|installed|ran it|did it)\b/i,
  deploy: /\bdeploy\b/i,
  repeat: /\bstill (not|no|doesn'?t|don'?t|isn'?t|can'?t|shows?|see|seeing|getting|has|broken|wrong|failing|happening)\b|\b(give|send|show) (me )?(it |that |the \w+ )?again\b|\b(fix|try|do|check|run) (it |this |that )?again\b/i,
  correction: /^(no[,. ]|wrong|that'?s (wrong|not)|not correct|actually\b)/i,
};

function userText(d) {
  if (d.type !== "user" || d.isMeta || d.isSidechain) return null;
  const c = d.message?.content;
  let t = typeof c === "string" ? c : Array.isArray(c) ? c.filter((b) => b?.type === "text").map((b) => b.text).join("\n") : "";
  if (Array.isArray(c) && c.some((b) => b?.type === "tool_result")) return null;
  t = t.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "").trim();
  if (!t || /^<(local-command|command-message|command-args)/.test(t) || /^<local-command-caveat>/.test(t)) return null;
  return t;
}

const out = { at: new Date().toISOString(), days: DAYS, projects: {}, totals: {}, commands: {} };
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

let dirs = [];
try { dirs = readdirSync(ROOT); } catch {}
for (const dir of dirs) {
  const pdir = join(ROOT, dir);
  let files = [];
  try { files = readdirSync(pdir).filter((f) => f.endsWith(".jsonl")); } catch { continue; }
  const P = { sessions: 0, user_msgs: 0 };
  for (const f of files) {
    const fp = join(pdir, f);
    try { if (statSync(fp).mtimeMs < since) continue; } catch { continue; }
    let lines;
    try { lines = readFileSync(fp, "utf8").split("\n"); } catch { continue; }
    let counted = false;
    const toolName = new Map();
    for (const line of lines) {
      if (!line) continue;
      let d; try { d = JSON.parse(line); } catch { continue; }
      if (d.timestamp && Date.parse(d.timestamp) < since) continue;
      if (d.isSidechain) continue;
      if (d.type === "assistant" && Array.isArray(d.message?.content)) {
        for (const b of d.message.content) if (b?.type === "tool_use") {
          toolName.set(b.id, b.name);
          if (b.name === "ExitPlanMode") inc(P, "plans");
          if (b.name === "AskUserQuestion") inc(P, "questions");
        }
      }
      if (d.type === "user" && Array.isArray(d.message?.content)) {
        for (const b of d.message.content) if (b?.type === "tool_result") {
          const txt = typeof b.content === "string" ? b.content : JSON.stringify(b.content || "");
          if (b.is_error && /doesn't want to proceed|was rejected|user declined/i.test(txt)) {
            const n = toolName.get(b.tool_use_id);
            // A plan sent back with a question or an added ask is feedback, not a wrong plan.
            // Claude Code appends a "Note: The user's next message may contain a correction..." line. Drop it,
            // or the trailing "?" test never sees the user's own words.
            const fb = (txt.split(/the user said:?/i)[1] || "").replace(/\s*Note: The user's next message[\s\S]*$/, "").trim();
            const planKind = /\?\s*$|^(also|and|can you|could you|what|why|how)\b/i.test(fb) ? "plan_questions" : "plan_rejections";
            inc(P, n === "ExitPlanMode" ? planKind : n === "AskUserQuestion" ? "question_rejections" : "tool_denials");
          }
          // Only real denials are errors. Tool output that merely quotes the text (grep, file reads) is not.
          if (b.is_error && /denied by the Claude Code auto mode classifier/.test(txt)) inc(P, "classifier_denials");
        }
        const c = d.message.content;
        const raw = c.filter((b) => b?.type === "text").map((b) => b.text).join("\n");
        for (const m of raw.matchAll(/<command-name>\/?([\w:-]+)<\/command-name>/g)) inc(out.commands, m[1]);
      }
      if (typeof d.message?.content === "string") {
        for (const m of d.message.content.matchAll(/<command-name>\/?([\w:-]+)<\/command-name>/g)) inc(out.commands, m[1]);
      }
      const t = userText(d);
      if (!t) continue;
      if (!counted) { P.sessions++; counted = true; }
      P.user_msgs++;
      const short = t.length < 80;
      for (const [k, re] of Object.entries(BUCKETS)) {
        if (k === "repeat" ? re.test(t) : short && re.test(t)) inc(P, k);
      }
    }
  }
  // Project folders are named after their absolute path. Drop the home-folder part so no username is stored.
  if (P.user_msgs) out.projects[(dir.startsWith(HOME_SLUG) ? dir.slice(HOME_SLUG.length) : dir).replace(/^-+/, "") || "home"] = P;
}
for (const P of Object.values(out.projects)) for (const [k, v] of Object.entries(P)) inc(out.totals, k, v);

// Kill switch signal for auto-ship (context/constraints.md Git): reverts and fix-up PRs in the window.
out.reverts = {};
for (const r of loadRepos()) {
  if (!r.remote) continue;
  const log = git(r.path, ["log", `--since=${DAYS}.days`, "--pretty=%s", "origin/main"]) || "";
  const n = log.split("\n").filter((s) => /^revert|\bfix-?up\b|^fixup!/i.test(s)).length;
  if (n) out.reverts[r.name] = n;
}
const s = out.totals.sessions || 0;
out.rates = s ? {
  approvals_per_session: +((out.totals.approval || 0) / s).toFixed(2),
  handoffs_per_session: +((out.totals.handoff || 0) / s).toFixed(2),
  plan_rejection_rate: out.totals.plans ? +((out.totals.plan_rejections || 0) / out.totals.plans).toFixed(2) : 0,
} : {};

try {
  mkdirSync(join(HQ_ROOT, "system", "state"), { recursive: true });
  writeFileSync(join(HQ_ROOT, "system", "state", "retro-signals.json"), JSON.stringify(out, null, 2) + "\n");
} catch {}
if (process.argv.includes("--json")) console.log(JSON.stringify(out, null, 2));
else {
  console.log(`transcript-mine: last ${DAYS} days, ${s} sessions, ${out.totals.user_msgs || 0} user messages`);
  console.log(`totals ${JSON.stringify(out.totals)}`);
  console.log(`rates ${JSON.stringify(out.rates)}  reverts ${JSON.stringify(out.reverts)}`);
}
