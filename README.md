# HQ

A personal operating system for Claude Code. Run the onboarding interview once, and every session after
that already knows your goals, your projects, and how you like to work.

## Why
- **Stop re-explaining yourself.** One interview builds your context files. Every session starts informed.
- **Code and everything else, one picture.** `/sync-hq` pulls each code project's status, decisions and
  blockers back into one place.
- **It improves itself.** A weekly `/retro` reads friction in your sessions and proposes fixes. Small fixes
  apply directly, rule changes wait for your approval, and the critic checks every plan first.
- **Real specialists, not one-off prompts.** `/learn` turns videos, podcasts and articles into a sub-agent,
  transcribed locally for free, and keeps it only if it beats plain Claude in a blind test.
- **You own it.** Plain markdown in a repo you control. Daily check-ins and weekly review are opt-in, with no
  streaks and no tracking.

## Requirements
- Claude Code (logged in), Node 18+, git
- Optional, for the distiller and `/learn`: yt-dlp, ffmpeg, whisper.cpp (the installer prints the command)

## Setup
1. Clone or copy this folder anywhere, then `git init && git add -A && git commit -m "init"` inside it.
2. Run `node setup/install.mjs` from that folder. It is safe to re-run and backs up `~/.claude/settings.json`
   first. Add `--retro-schedule` to run `/retro` every Sunday.
3. Run `claude` in the folder, then `/onboard` (60 to 90 min, one section at a time is fine).
4. In each code project, open Claude Code and run `/sync-hq` once to link it.

Day to day, read [USAGE.md](USAGE.md) or ask Claude "what should I run?".
Verify script, hook test, unattended runs, privacy notes and uninstall are in [docs/advanced.md](docs/advanced.md).
