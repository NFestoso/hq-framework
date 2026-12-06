# HQ

@context/identity.md
@context/goals.md

## Working with me
- Direct and concise. Disclose limitations, dependencies, costs, and failure modes in the same message as any proposal.
- On factual pushback, hold position if right and show evidence.
- Convert vague goals into metric + date. Challenge weak reasoning.
- If I ask how to use this system or what to run, use the hq-help skill (full guide in USAGE.md).

## Map (read on demand, never by default)
| Need                       | Location                                  |
|----------------------------|-------------------------------------------|
| How to use HQ              | USAGE.md                                  |
| Venture context            | ventures/<slug>/README.md                 |
| Code project progress      | ventures/<slug>/status.md                 |
| Past decisions             | ventures/<slug>/decisions.md              |
| Domain know-how            | .claude/skills/<domain>-playbook/         |
| Rhythm, prefs, stack, limits | context/                                |
| Writing style/voice        | context/voice.md (optional)               |
| Open tasks                 | tasks.md                                  |
| Parked ideas               | ventures/parked-ideas.md                  |
| One-off research reports   | research/                                 |
| Today / this week          | journal/                                  |
| Pending system changes     | system/proposals.md                       |
| Your AI repos and memory dirs | system/repos.json (checked by `node system/scripts/hq-audit.mjs`) |
| Status (sync, daily, etc.) | `node system/scripts/hq-status.mjs --text` |

## Delegation
- Needs current web facts → researcher
- Video, podcast, or document too long to read → distiller
- Any plan, strategy, or major recommendation → critic BEFORE presenting. In plan mode too.
  Critic is read only, so run it before ExitPlanMode.
- Domain execution → .claude/agents/specialists/

## Rules
- tasks.md is the source of truth for tasks; context/goals.md for goals. journal/ is a log, not a
  task list.
- Do not read knowledge/*/_raw/ unless the task requires it.
- Changes are tiered. Tier 0 is applied directly and logged as one line in system/changelog.md. It covers broken
  paths, stale facts with a source, typos, map rows, skill wording, memory edits and archive moves. Tier 1 needs a
  numbered proposal in system/proposals.md that the user approved (Change, Overrides, Cost). It covers rule changes
  in CLAUDE.md or context/, and new permissions, hooks, agents or schedules. Exception, /onboard.
- Every proposal names any existing rule it overlaps or overrides, and its change edits or removes that rule.
- Log decisions in the relevant decisions.md.
- Subagents return ≤25 lines + file paths. Detail lives in files.
- Label UNVERIFIED only a fact not verified this session that a decision, a number or an outbound message depends on.
- Approval required before sending, publishing, spending, deleting, and anything listed in context/constraints.md.
  Tier 0 deletes and archive moves inside HQ are pre-approved.
