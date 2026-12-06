# Advanced

`<hq>` below means the folder you installed HQ in.

## What the installer does
- Links the core agents plus `/sync-hq` and `/hq-help` into `~/.claude`, so they work in every project.
- Adds `HQ_ROOT`, HQ folder access and the sync reminder Stop hook to `~/.claude/settings.json`.
- Writes `system/repos.json` (gitignored) with your HQ path. `/sync-hq` adds each linked repo.
- Checks the local transcription tools and the whisper model. Missing ones are listed under "Needs attention".
- The project's `.claude/settings.json` adds a SessionStart hook that prints HQ status at the start of each session.

## Verify your setup
Run `claude` in `<hq>`, then paste.
```
Verify my HQ setup. Report pass/fail for each, don't fix anything silently:
1. List the subagents you can see; researcher, critic, distiller should be there.
2. List skills; daily, onboard, learn, retro, weekly-review, sync-hq, hq-help should be there.
3. Run: echo $HQ_ROOT && node "$HQ_ROOT/system/scripts/hq-status.mjs" --text
4. Run: node system/scripts/hq-audit.mjs and report the problem count.
5. Have the researcher answer one current-events question with WebSearch, with sources.
6. Use the claude-code-guide agent to check every frontmatter field in .claude/ and the
   hooks entry in ~/.claude/settings.json against current Claude Code docs. List conflicts.
```

## Test the reminder hook without Claude
Inside a linked repo with a commit since your last sync.
```
echo "{\"session_id\":\"test-$RANDOM\",\"cwd\":\"$PWD\"}" | node "$HQ_ROOT/.claude/hooks/sync-reminder.mjs"; echo "exit $?"
```
`exit 2` plus a reminder message means it works. `exit 0` with no message means nothing to remind.
Inside Claude Code, `/hooks` should list the Stop hook.

## Weekly retro
- `/retro` runs `hq-audit.mjs` and `transcript-mine.mjs`, then writes `system/state/retro/<date>.md` with the
  top 5 friction points and a fix for each. `/weekly-review` reads that report.
- Privacy. `transcript-mine.mjs` reads the transcripts of all your Claude Code projects in `~/.claude/projects`
  and writes counts only to `system/state/` (gitignored). It never stores message text or your username.
  `/retro` reads a few user turns near a high count to find the cause and never writes them to a file.
- Phase A (default) is read only. Change `PHASE: A` to `B` in `.claude/skills/retro/SKILL.md` to let it apply
  Tier 0 fixes on a branch and open a PR. It never merges.
- Schedule. `node setup/install.mjs --retro-schedule` writes a launchd job on macOS (Sunday 07:00) and prints the
  command to load it. On Linux it prints a cron line. Re-run it after moving HQ or upgrading node.
  Remove on macOS with `launchctl bootout gui/$(id -u)/com.hq.retro`, then delete the plist in
  `~/Library/LaunchAgents/`.
- Cost. The scheduled run uses `claude -p` with your login. On a subscription that is $0 extra. If you are
  logged in with an API key, each run bills that key.

## Auto-ship (opt-in)
`/onboard boundaries` asks whether Claude may branch, commit, open a PR and merge its own finished HQ work. It
never squashes or pushes to main. If 2 or more reverts or fix-up PRs land in 2 weeks, it goes back to asking.
Needs `gh` logged in and a GitHub remote.

## Unattended runs in the cloud
Cloud routines need this repo on GitHub, and they won't see your `~/.claude` setup or local code repos. To run
`/weekly-review` as a routine, use `/schedule every Sunday 6pm: run the weekly-review skill in unattended mode`.
The distiller needs local tools, so it does not run in cloud routines.

## What's been tested and what hasn't
Tested on macOS with Node 20.
- Installer on a fresh clone at a new path, with a scratch home folder. Re-runs.
- hq-status, hq-audit (0 problems on a fresh install) and transcript-mine.
- Reminder hook scenarios (non-repo, HQ folder, unlinked repo, never synced, repeat in session, just synced).

Not tested.
- Linux and Windows since the retro loop was added. On Windows, links are junctions and hooks may need
  PowerShell adjustments. The retro schedule has no Windows option.
- The skills' prompt behaviour. Expect to tune them after a week of use.

## Upgrading from the Gemini version
The distiller and `/learn` no longer use Gemini. `gemini-extract.ts` and the npm dependencies are gone. Remove
`GEMINI_API_KEY` from `<hq>/.env` if nothing else uses it, delete `node_modules`, and install the local tools.

## Uninstall
- Remove `~/.claude/agents/hq-core`, `~/.claude/skills/sync-hq`, `~/.claude/skills/hq-help`.
- In `~/.claude/settings.json`, remove `env.HQ_ROOT`, the HQ entry in `permissions.additionalDirectories` and the
  Stop hook mentioning `sync-reminder.mjs`. Backups sit next to it as `settings.json.bak-*`.
- If you set up the retro schedule, remove it as shown above, or delete its crontab line.
