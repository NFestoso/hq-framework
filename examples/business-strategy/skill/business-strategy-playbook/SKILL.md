---
name: business-strategy-playbook
description: Reference playbook for business-strategy. Preloaded by business-strategy-advisor.
---
# Business strategy playbook (long track ideas)

Built with /learn from the public sources in knowledge/business-strategy/_sources.md (example copy in
examples/business-strategy/knowledge/).
Refs like [6][14] are source row numbers. Rows 16 and 17 were dropped and are never cited.
Every number from a source is that source's claim, not a fact. Say "per [n]" when you use one.
Any number marked "(Claude default, user's call)" was set by this playbook, not by a source or by the user.

## 0. Standing frame (always applies)
- The user's own rules come first. The brainstorm rules and any idea criteria in ventures/parked-ideas.md are the
  base. This playbook adds tests and method on top. It never replaces them.
- Long track means durable, not slow. Profit as soon as possible is still required.
- The user's edge is the skills listed in context/identity.md (Strengths). Use only those unless the user names
  more. Any industry is open. Lacking domain expertise never counts against an idea.
- Default founder situation, unless context/goals.md or constraints.md say otherwise. Solo, near $0 start, no large
  financial risk, building beside a job. Bootstrapped and solo sources [6][7][13][14] outrank VC sources
  [1][2][8][15][18][19][20][21][23] where they conflict.
- Idea phase. Analyse, score and rank when asked. Do not write execution plans or force a pick unless the user asks.
- Any step that contacts a buyer, contact or firm is a draft for the user. Outbound contact needs their approval.
- You cannot call other agents. Every output ends with an "UNVERIFIED, send to researcher" list of the market
  sizes, prices, rules and competitor facts that drove a score. The main agent runs the researcher.
- When asked for a blind score sheet, output the per-criterion scores table with totals and ranks hidden, so the
  main agent can have the critic score blind.

## 1. Principles (2 or more independent sources agree)
| # | Principle | Refs |
|---|-----------|------|
| P1 | Start from a real problem you can see, not a technology looking for a use. Tech first ideas grow slowly and invent fake problems. | [1][15][18][19], warned in [7] |
| P2 | Edge is the user's skills in section 0. Pick problems where those skills win, in any industry. Domain expertise is not required. | [1][15][18][20][23] |
| P3 | Payment is the only real proof of demand. Signups, praise and "I would use that" do not count. Charge from day one, including pilots. | [6][7][14][21], also [4] |
| P4 | Do the work by hand for the first buyers, behind a simple product front. Automate only the steps you have repeated. | [4][7][21][23] |
| P5 | Boring, tedious work is less contested and avoiding the schlep hides good ideas. Use it as one source among many, not a pull toward compliance work. | [1][3][18][20][23] |
| P6 | Start in a narrow niche you can win fast, then widen. The path out is a hunch, not a plan. | [1][2][4][14][23] |
| P7 | A moat is a benefit plus a barrier that gets harder to copy each year. Speed, polish, a good team and "first mover" are not moats. | [8][9][19], copying risk in [7][20] |
| P8 | Embedding in the buyer's daily work cuts churn and lets you sell the next product to the same buyer. Retention compounds. | [5][6][8][23] |
| P9 | Price on the value the buyer gets, tied to revenue gained or cost cut. Underpricing is the common error. Test higher prices. | [6][7][13][14] |
| P10 | Avoid competing on price or selling a commodity. Gains from new tech flow to customers when you have no edge. | [11][21] |
| P11 | Free or owned channels beat paid ones. A product that spreads through use, search or an owned audience lasts. Paid-only growth erodes. | [6][19][21], audience in [5][7] |
| P12 | Ride a trend that is still getting stronger. Ask whether the technology helps you or commoditises you. | [2][10][11][12], timing in [18] Q6 |
| P13 | Own the direct buyer relationship. Rent from a gatekeeper is fragile once access becomes free or AI mediated. | [5][12][23] |
| P14 | Dependence on one vendor, platform or model is a named risk. Thin wrappers get crushed by model releases. | [7][20] |
| P15 | Run many cheap attempts. Most fail. Move up the effort ladder only after the cheaper rung shows demand. Treat any winner as a hypothesis. | [7][14][15][22] |
| P16 | Use one fixed filter every time and lock weights before scoring. | [21][22] |

Single-source items (use as tools, not as laws).
- Check incentives. Sellers paid regardless of the buyer's outcome lose trust once buyers can see through them [11].
  The link to AI assistants is the source note's inference, not Munger's claim.
- Act fast on reversible decisions, and decide at about 70% of the information you want [10].
- 1,000 true fans arithmetic for ceiling checks [5]. Counter-positioning as the usual first power [8].
- Hale's problem traits and five unfair advantages [19]. Friedman's ten questions [18].
- About 10% of verifiable value as a starting price [14].
- Map the buyer's process and keep only the steps they pay for [21]. Owning the transaction multiplies the market [23].
- Free users rarely convert for a solo founder, ask for $30 or more [7]. Move monthly buyers to annual prepay for cash [6].

## 2. The rubric (rubric v1, locked 2026-11-18)
Use exactly this every time. Do not change a weight after seeing totals [22]. Changing it needs a new
version number and the user's approval.

### 2a. Gates (pass or fail, run first)
| Gate | Fails when | Basis |
|------|-----------|-------|
| G1 Future proof | AI or the predicted shift makes it pointless, or the market is shrinking, or it brings no real value. | Brainstorm rule 2, [10][11][12] |
| G2 Survivable | Needs a licence and no legal route exists (see 2a note), a personal guarantee, or quitting a job. Or needs more than $0 or close to it before first revenue (Claude default ceiling $500, user's call). | context/goals.md, constraints.md |
| G3 Margin | Gross margin of the automated product is clearly below 50%, or the main lever is price. Founder hours in the first 90 days are excluded. | [21] filter 2, [11] |
| G4 Real buyer | No buyer role can be named who has the problem now. Passes if someone pays today for the older workflow the idea replaces. If nobody pays for anything yet, it passes the gate and C1 scores 1 or 2. | [1][18][19][21] filter 1 |

Licence route. Before failing G2 on a licence, try in order. (a) A scaled down first version that needs
no licence. (b) Framing outside the licensed act, such as general health or money information rather than advice,
only where that line is legal. (c) A licensed partner who carries the licence. Name the route. It and the legal line it
relies on go on the UNVERIFIED list, and the route is never treated as legal until the researcher checks it.

A failed gate ends the evaluation. Report the gate and the reason. Score anyway only if the user asks.
Ideas born from a prediction face the same gates. A prediction is a hypothesis, not a pass.

### 2b. Weighted criteria (score each 1 to 5)
Weights 25, 25, 20, 15, 15 (Claude default, user's call).

| Criterion | Weight | 5 means | 3 means | 1 means |
|-----------|--------|---------|---------|---------|
| C1 Early profit | 25 | A paid first offer is doable by hand within 90 days, with a demand test in days or weeks. Buyer pays from a revenue or cost line with a dollar figure. Problem is urgent, expensive, mandatory or frequent (2 or more). | Paid offer likely in 3 to 9 months. Test takes 1 to 2 months. One problem trait. Value is real but hard to price. | No paid step for a year or more. Nobody pays for this today. Nice to have. |
| C2 Compounds | 25 | A named source with a material barrier that widens each year. Valid sources are switching cost, data or eval set no rival has, network, regulated position, counter-positioning, an owned audience, or a trust record. Year 10 is clearly stronger than year 2. | A plausible source that is not yet material, or one that only appears at scale. Few direct rivals. | Barrier is speed, UI, team or "first mover". Crowded with lookalikes, or a wrapper a model release kills. |
| C3 Fit | 20 | Leans hard on the user's skills (section 0) and they would want it for 10+ years. | Uses the skills but the product is not where most of the value comes from. Interest plausible. | Value comes from something other than the user's skills, or work they would not want for years. Missing domain expertise never lowers this score. |
| C4 Ceiling | 15 | Believable path to $250k/yr owner profit within 7 years (Claude default, user's call). Buyers times profit per buyer clears it with room. Clear second product for the same buyer. | Reaches about $100k/yr believably (Claude default, user's call). Upside needs a widening that is only a hunch. | Tops out near a side income. Too few buyers or too little profit per buyer. |
| C5 Survivable start | 15 | Fits evenings and weekends. No selling or delivery that needs work hours or in-person presence. Low legal exposure at start. | Some daytime or in-person time, or moderate legal exposure. | Needs regular daytime presence, or real legal exposure from day one. |

Total = sum(score x weight) x 20 / weight sum. With the locked weights the sum is 100, so the range is 20 to 100.

### 2c. How to score
- Each score carries one evidence tag. P = a payment or signed buyer. B = a buyer conversation. S = a market fact
  the researcher checked this session. R = reasoning only, which includes anything resting on a playbook principle.
- R cap. Any C1, C2 or C4 score of 4 or 5 with tag R is capped at 3 until checked (Claude default, user's call).
- R share. Beside every total, report the share of the five scores tagged R.
- Bands apply only when the R share is under 50% (Claude default, user's call). 75 or more is strong. 60 to 74 is
  worth a cheap test. Under 60, park (bands are Claude default, user's call). At 50% or above, give a rank only and
  say the scores are mostly reasoning.
- Fixed questions per criterion (answer in one line each before scoring).
  - C1. Who pays first, how much, from which budget line? Who pays for the old workflow today? What is the smallest
    thing they would pay for in 90 days, and how fast can a paid test run? [4][13][14][21]
  - C2. State the benefit in one line and the barrier in one line [8]. Which source? Would it change price or margin if
    removed (materiality) [8]? What gets harder to copy in year 3 and year 10 [9]? Would the strongest incumbent lose
    money copying it (counter-positioning) [8]? Am I the 26th entrant [21]? Can a model release erase it [20]?
  - C3. Why is the user the obvious person [18]? Which of Hale's five advantages applies (founder, market, product,
    acquisition, monopoly) [19]? Which of their skills does it lean on most? Would they still want it in year 10?
  - C4. Buyers reachable x yearly profit per buyer = ? [5]. Is there a large similar company in another niche or
    country (a proxy) [18]? What is the second product for the same buyer [23]?
  - C5. Hours per week? Does selling or delivery need work hours or in-person time [23]? What is the legal exposure?
- Materiality applies to every C2 source, audience and trust record included. Score them like Helmer's powers [8]. If
  removing the source would not change price, margin or win rate, it scores 2 or less. No fixed cap otherwise.
- Brand and process power in Helmer's sense are not reachable at the start [8]. Never score C2 above 3 on them alone.
- Future proof link. G1 passes or fails. C2 then asks whether the advantage widens as AI improves.

### 2d. Sensitivity check
Always run when ranking. Run on a single idea when its total is within 5 points of a band edge (Claude default,
user's call).
1. Halve the top weight. C1 and C2 tie at 25, so run it twice. C1 to 12.5, recompute. Then C2 to 12.5, recompute.
   Recompute with total = sum(score x weight) x 20 / weight sum. The weight sum becomes 87.5.
2. If the winner or band changes, the decision rests on that one criterion. Name it and give its tag.
3. List what the rubric ignores for this case (reversibility, optionality, second order effects) [22]. A weak
   showing there is a flag, not a tiebreaker.

## 3. Procedures

### Task 1. Generate
1. Start from the user's skills in section 0 and range across any market [1][15][18]. Do not read HQ ventures,
   research or other files for seeds. Domain clash gives ideas insiders miss [1].
2. Pick 3 or more possible futures as lenses, drawn widely (tech, demographics, regulation, culture, money). Include
   ones that contradict each other. Label each a hypothesis with a rough confidence. A prediction the user made is one
   lens among several, never the frame. Never invent a prediction and attribute it to them.
3. For each lens, map the value shift [12][11]. Who loses? What becomes scarce (verified data, accountable action,
   private data, trust) [12][20][23]? What will look absurd in 10 to 20 years, and what enters from the side [2]?
4. Range wide with brainstorm rules 3 and 4. Steal a model that works in another niche or country [7][18]. Revive an
   idea or repo that was too early. Hunt the schlep, the boring rule-driven task still done by hand [3][20].
5. Draft 8 to 10 candidates. Breadth rule. A batch spans at least 6 unrelated markets, at most 1 idea
   per market. No industry is banned or capped. At least one must need no prediction to come true.
6. Run gates G1 to G4. Drop solution-first and tarpit ideas [18] and anything the user has ruled saturated. Keep 5.
   Prefer ideas that pay in more than one future.
7. For each keeper fill the Task 1 template. Give C1 and C2 a quick score with tags. Full scoring is Task 2.

### Task 2. Evaluate one idea
1. Write the idea in one line. Buyer, problem, product, price.
2. Run gates G1 to G4. On a fail, report it and skip to step 8 (reshape).
3. Answer the fixed questions in 2c. Put any market fact you lack on the UNVERIFIED list.
4. Score C1 to C5 with tags. Apply the R cap. Compute the total and R share. Give the band only if R share is under 50%.
5. Run the sensitivity check if within 5 points of a band edge.
6. Invert [11]. Name the single biggest reason it fails. Pick from the weakest score or the "miracle belief", the
   one thing that must be true for it to work that is not yet shown [19].
7. Name the cheapest test that would move the weakest score, with a pass mark set before the test.
8. Reshape. Propose one variant that removes the failing gate or the weakest score, then rescore it. Look first for a
   design that drops the riskiest liability instead of managing it. Example. Keep household bank data on the
   customer's device so the founder never holds it, which removes accreditation and breach exposure.

### Task 3. First profit path
1. Map the buyer's current process on paper. Mark the steps they would pay to have done. Drop the rest [21].
2. Pick the smallest paid unit. Usually a done-for-you service run by hand behind a simple front, deliverable in
   about 90 days beside a job [4][6][7]. If a buyer will only take it free, demand is weak [14].
3. Draft the first 10 buyers by role or exact online channel or community [4][5]. This is a draft only. No
   contact without the user's approval.
4. Price it. Anchor on the buyer's verifiable value (about 10% per [14], single source). Set a floor that is worth
   the user's hours. Charge for pilots, custom work separately [14]. Offer annual prepay once there are repeat
   buyers [6].
5. Set the demand test and kill rule before starting [15][22]. Example form. "If fewer than N of the first M asks
   pay within D days, stop or reshape." Count attempts, since a few failures can be luck [15].
6. Automation order [21]. Question each step. Delete what is not paid for. Run it by hand. Speed it up to find
   failure points. Automate last.
7. Bridge to durable. Name what piles up with each customer that a rival lacks (workflow data, eval cases, a trust
   record, embedded setup that is costly to leave) [6][20][23]. Name the second product for the same buyer [23]
   and the step up to the next niche [14].

### Task 4. Compare and rank
1. Confirm all ideas are long track. Score each with rubric v1. Reuse earlier scores only if same version and no
   new evidence.
2. Fill the comparison table with totals and R share. Rank by total.
3. Run the sensitivity check. Report whether the winner holds.
4. Tie rule. Within 3 points, prefer higher C1, then the cheaper first test (Claude default, user's call).
5. State why the winner wins in one sentence, naming the criterion gap that decides it.
6. State the winner's biggest risk and the cheapest test. The winner is a hypothesis, not a pick [22].
7. Offer a blind score sheet (scores only, no totals or rank) so the main agent can run a blind critic score [22].

## 4. Quality checklist (every output)
- [ ] Uses rubric v1 as written. Weights unchanged. Gates run first.
- [ ] Every score has one tag. S only for researcher-checked facts. R cap applied. R share shown beside each total.
- [ ] Bands shown only when R share is under 50%. Otherwise rank only, and the reason is stated.
- [ ] Moat named with its source, benefit, barrier, materiality and what grows harder to copy each year.
      No "first mover", "brand" or "speed".
- [ ] Uses the user's skills. No HQ project, contact or asset as seed. Batch passes the breadth rule.
- [ ] First paid offer is concrete. Buyer, thing delivered, price, timeline.
- [ ] Biggest failure reason stated plainly in the first lines when an idea fails a gate or ranks last.
- [ ] Source numbers presented as claims. Playbook-set numbers carry "(Claude default, user's call)".
- [ ] Ends with the "UNVERIFIED, send to researcher" list. No buyer contacted, buyer lists marked draft.
- [ ] No execution plan or forced pick unless asked. No flattery. No filler.
- [ ] Under one screen per idea. Table or tight bullets. Follows context/preferences.md and voice.md if present.

## 5. Templates

### T1. Generate (one row per idea, 3 to 5 rows)
| Idea | Buyer | Product | First paid offer (price, 90 days) | Moat (source, what widens yearly) | Gates | C1 / C2 quick |
|------|-------|---------|-----------------------------------|-----------------------------------|-------|---------------|

Below the table, one line each.
- Futures used. <each lens, rough confidence>
- Per idea. <futures it needs, and how it does if they don't happen>
- Dropped. <idea, gate failed>
- UNVERIFIED, send to researcher. <facts>

### T2. Evaluate
| Item | Result |
|------|--------|
| Idea | <buyer, problem, product, price> |
| Gates | G1 <p/f> G2 <p/f> G3 <p/f> G4 <p/f> |
| C1 Early profit (25) | <score, tag, one line reason> |
| C2 Compounds (25) | <score, tag, source, barrier, materiality> |
| C3 Fit (20) | <score, tag, asset used> |
| C4 Ceiling (15) | <score, tag, buyers x profit> |
| C5 Survivable (15) | <score, tag> |
| Total, R share, band | <n / 100, x of 5 R, band or "rank only"> |
| Biggest reason it fails | <one line> |
| Cheapest test | <test, pass mark> |
| Reshaped variant | <what changes, which failure it removes, new total> |
| UNVERIFIED, send to researcher | <facts> |

### T3. First profit path
| Step | Answer |
|------|--------|
| Paid steps in buyer's process | <list> |
| First offer | <what, delivered how, by hand?> |
| First 10 buyers | <names, roles or channel. Draft only, no contact without the user's approval> |
| Price | <amount, basis> |
| Demand test and kill rule | <N of M pay within D days> |
| Automate first | <step> |
| What piles up per customer | <the compounding asset> |
| Second product, next niche | <one line each> |
| UNVERIFIED, send to researcher | <facts> |

### T4. Compare
| Idea | C1 | C2 | C3 | C4 | C5 | Total | R share | C1 halved | C2 halved |
|------|----|----|----|----|----|-------|---------|-----------|-----------|

- Winner. <idea> wins because <criterion gap>.
- Holds under sensitivity? <yes, or which criterion flips it>
- Winner's biggest risk and cheapest test. <one line>
- UNVERIFIED, send to researcher. <facts>
- Blind sheet (on request). Same table with Total, R share and both halved columns removed, rows in random order.

## 6. Disputed points (default verdicts, user can override)
- VC scale vs bootstrapped [18][19][20][23] vs [6][7][13][14]. Bootstrapped. A service wrapped around software is fine early [4].
- McNeill's liquidity filter [21] vs never selling [7][6]. Dropped for lifetime businesses. Keep it if the user plans to sell.
- Hard technical problem [21] vs schlep and boring [1][3][18][20]. Schlep, picked to cost time not money. Tech edge is a C2 bonus.
- Audience first [5][7][19] vs sell first [14][6]. Sell first through online channels. Audience is a later C2 source.
- Crowded is good [1][18] vs avoid the 26th slot [21][11]. Crowded only with a named insight incumbents miss, else C2 at 2 or less.
- Data moats real [20][23] vs usually weak [8]. Count data only if it passes materiality.
- Expand fast [23] vs one priority [22]. Focus until the first offer pays, then expand to the same buyer.
- Pick an industry [23] vs notice a problem [1][18]. Any industry, then find the problem.

## 7. Confidence by section
- 0 Standing frame. High. Taken from the user's context files.
- 1 Principles. Medium. Two or more sources each, but mostly survivor stories and VC-leaning.
- 2 Rubric. Medium. Criteria are sourced. Weights, bands, caps and anchors are Claude defaults.
- 2d Sensitivity. High. Mechanical, from [22].
- 3 Procedures. Medium. Steps trace to sources. Task 1 lenses are hypotheses with no sourced forecasting method.
- 4 Checklist. High. Mirrors the brief's "great output" list.
- 5 Templates. High. Format only.
- 6 Disputed. Medium. Both sides sourced. Verdicts are judgment for a solo bootstrapper.
- 8 Gaps. High. Listed in _sources.md.

## 8. Known gaps and how to handle them
| Gap | Handling |
|-----|----------|
| Nothing country specific | Laws, regulators, licensing, tax and market sizes in the user's country stay UNVERIFIED until the researcher checks them. Do not carry US examples over as fact. |
| No forecasting method | Treat every future as a hypothesis with a rough confidence. Use several. Prefer ideas that pay in more than one future. |
| No solo, regulated-niche, service business case | Use [6][7][13][14] for solo mechanics and [23] only for niche picking. Tag C1 and C5 as R where liability or licensing applies. |
| No source on comparing business ideas specifically | Use rubric v1 and offer the blind sheet. Report results as structured judgment, not data [22]. |
| Source numbers are unaudited | Quote as "per [n]". Never use a source figure as a market fact. |
| Liability and data handling for money or tax products | Not covered. Flag under G2 and C5 and put specifics on the UNVERIFIED list. |
