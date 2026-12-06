---
name: retro
description: Weekly self-improvement retro. Reads friction signals from the past week's Claude Code sessions and the reference audit, then reports the top fixes. Runs on a weekly schedule if installed, or when the user types /retro.
disable-model-invocation: true
---
# Retro

Phase is set at the top of this file. **Phase A** (default, until the user switches it) is read-only. Write the
report and stop. **Phase B** also applies Tier 0 fixes on a `retro/YYYY-MM-DD` branch, writes Tier 1 items as
proposals, and opens one PR. Never merge, in either phase. Switch to B only after a few Phase A reports look right.

PHASE: A

1. From the HQ root, run exactly `node system/scripts/hq-audit.mjs --quiet` and
   `node system/scripts/transcript-mine.mjs --days 7` (relative paths, no `cd`, no chaining, so the scheduled
   run's allowlist matches).
   Read `system/state/audit.json` and `system/state/retro-signals.json`. Compare with the last report in
   `system/state/retro/` if one exists.
2. Pick the 5 biggest friction points. Sources, in order:
   - Kill switch, only if context/constraints.md has auto-ship on. 2 or more reverts in `reverts` → put it
     first and say auto-ship must pause.
   - Audit problems (broken paths, unlinked repos, memory links, closed proposals, budgets).
   - High rates (approvals, hand-offs, plan rejections, classifier denials, repeats, corrections).
   - For a high rate, open the week's main-session transcripts in ~/.claude/projects/*/ and read only the
     user turns near the signal, to find the cause. Keep what you read in context. Never copy message text,
     names, amounts, health or family details into any file.
3. For each point give: signal and count, likely cause, one concrete fix, and its tier (Tier 0 or Tier 1,
   per CLAUDE.md Rules). Fix ideas: a skill step, a memory edit, an allowlist entry, a script, a rule.
4. Write `system/state/retro/YYYY-MM-DD.md` (gitignored). Plain words, no quotes from transcripts, at most
   40 lines. Follow context/preferences.md for style. End with the rate table (this week vs last report).
5. Phase B only. Apply the Tier 0 fixes on branch `retro/YYYY-MM-DD`, log each in system/changelog.md, write
   Tier 1 fixes as numbered proposals in system/proposals.md, push the branch and `gh pr create`. Do not merge.
6. Reply in 5 lines or fewer with the report path and the top fix.
