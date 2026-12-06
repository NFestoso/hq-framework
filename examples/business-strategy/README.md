# Example specialist. Business strategy advisor

A worked example of what `/learn` produces. It is not installed by default.

## How it was built
1. `/learn` brief. Four tasks (generate ideas, evaluate one, find the first profit path, compare).
2. Source vetting. 23 public essays, talks and podcasts, listed in `knowledge/_sources.md` with credibility,
   conflicts of interest and verification status. Two were dropped after review.
3. The distiller turned each source into notes. Claude synthesised the playbook from principles that two or more
   sources agree on, and marked single-source items as tools, not laws.
4. Packaging. A playbook skill (the method) and a thin specialist agent that preloads it.
5. Blind eval. The specialist and plain Claude answered the same 3 prompts. The user scored the answers without
   knowing which was which. A specialist is kept only if it wins 2 of 3.

## Use it
Copy the files in, then restart Claude Code.
```
cp agent/business-strategy-advisor.md ../../.claude/agents/specialists/
cp -r skill/business-strategy-playbook ../../.claude/skills/
mkdir -p ../../knowledge/business-strategy && cp knowledge/_sources.md ../../knowledge/business-strategy/
```
Read section 0 and the rubric first. Every number marked "Claude default, user's call" is yours to change.
Changing the rubric needs a new version number.
