# State

_Updated 2026-12-31. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
decisions in `MISSION.md` and `career/CAREER.md`. Scores and closed items: `HISTORY.md`._

## Now: two loops, both resume after New Year

**NinjaOne (priority: friend inside, better pay).** Senior UI Software Engineer, UI Architecture
(listing `career/private/2026-12-15-ninjaone-ui-architecture-listing.md`). Friend referred him; 1 of 2
openings can be Canadian. Recruiter (Traci Martin) out for holidays: screen after New Year, date TBD.
Screen prep done 12-18 (detail `HISTORY.md` "2026-12-20" + `career/private/2026-12-18-ninjaone-research.md`):
comp = ask hire type + currency first, "upper part of posted range", floor CAD 180k, paid USD; Director
line = "officially Director of Software Automation" first. Product hook: he picks one (Katana AI/MCP), I check.
Loop: recruiter -> manager live code -> 2 devs debug -> VP. First loop (failed at VP):
`career/private/2025-12-ninjaone-first-loop.md`. Stories `career/private/2026-12-02-ninjaone-stories.md`.
Resume v1.07 sent 12-16; don't resend.

**Atlassian, Secoda team (backup).** Senior Frontend SWE. Recruiter screen done; tech screen after New
Year, likely first technical round of either loop. Everything (role, format, comp) in
`career/private/2026-12-24-atlassian-secoda.md`. 45 min: 20 min multi-part coding (state mgmt, right data
structure, no AI) + 15 min system design. Comp: base 144.9k–189k, hire "near baseline"; his current is
165k + ~8–10k bonus. RSU unknown. RSU/bonus details only come at offer
stage (recruiter has none, 12-24): compare year-1 total vs ~175k today then. No action until offer.

## Holiday prep, priority order (agreed 12-24; stop anywhere)
Atlassian coding = NinjaOne manager live-code skill, so coding reps serve both. Design is 1/3 of the
Atlassian screen and untouched since October.
- P0 setup (10 min): IDE with AI off, Vite React-TS template, CodePair link tested.
- **P1 NEXT: finish `exercises/0016-catalog-picker`, part 3 only** (paused 12-31). 1a, 1b, 2a, 2b green in
  browser. Resume: `npm run dev` there, read `PART-3.md` clock off, then ~6 min coding, solo, he runs "Done when"
  before calling. Ask if he already opened `PART-3.md` (unconfirmed); don't describe it unless he asks.
  Then `grade-exercise` + a learning record. Parts 1–2 pass **with help, clock not measured**: 1b unaided;
  owner lookup was `find` in a loop, offered a Set, taught Map; asked which way to key the tags Map; count-into-Map
  took 3 reviews (shadowed `tag`); mutated the inner Set; `a - b` sort on strings. Called for checks
  without running "Done when" himself. Good: spotted alone that imports are stable, so not deps.
- P2 RADIO lesson 5 (built, unworked) from zero + 15-min design drill: catalog search/autocomplete
  (assumptions, API shape, caching with a reason, pagination, one failure mode unprompted).
- P3 coding drill 2, aimed at P1's weakest spot (default: tree/lineage, recursion + Map index, reducer/normalized state).
- P4 design drill 2: streaming AI chat (timeouts, abort, retry, partial stream, cleanup).
- P5 full 45-min mock, Atlassian timing.
- P6 `exercises/0015-parts-inventory` (built + verified 12-20, not started; NinjaOne manager round).
- P7 NinjaOne: 5 design system/a11y from zero, 6 i18n + responsive, 8 AI-assisted exercise with
  CLAUDE.md + hook, plus front-end perf; then VP stories (5 + "lead cross-team initiatives"), own-work deep
  dive, Playwright/testing refreshers. If NinjaOne books a technical round first, P6/P7 jump ahead of P4/P5.
Homework: Snyk details from his PR history.

**Opener, every session (~5 min):** ONE cold-retest item per turn, scoped exactly; drop after 2 clean
passes on different days. Why-change out loud only on days before a call (v3 in
`career/private/2026-12-03-reasons-for-change.md`, bottom; must NOT say "new challenges", "nothing
exciting", "stopped being challenged"; why-here: 2 sentences, scale "thousands" + friend's word). Add an
Atlassian why-here line + one end-to-end "lean team, idea to shipped" story.
Retest list (passes): rebase at recruiter depth (1); staleTime vs gcTime (1; 12-30 not clean: omitted that gcTime starts at last unmount); when does a React.memo component still re-render, neutral, both halves (0);
key change = remount, cleanup then setup (1); re-render vs mount: does reading stale `data` fetch (0);
why `q=d` aborted (0); same entry vs filter match (0); why list empties on new key without keepPreviousData (0).
Never list answers next to topics.

Parked (`HISTORY.md`, "Parked 2026-12-02"): security track S1–S8, GR warm-ups, 0012, weekly rhythm. Java dropped.

## How to work with him now

**Teach-back works (10-28):** concepts clicked when he restated them in his own analogy (effect runs as
"parallel timelines", hooks as a class constructor) and I corrected the analogy. Ask him to say it back.
He may answer by voice dictation (macOS), so expect mistranscribed terms. Typed mocks are dropped
(his call, 10-15): he rehearses out loud alone. Don't end turns with "move on?". He says when.
Never remind him of the clock or prompt him for interview recall; he manages his time and brings
the debrief himself (his rule, 10-16).

## What we know about him (detail in `learning-records/INDEX.md`)

- **Real voids outside React. Teach from zero** (LR-0014, LR-0015).
- Review finds bugs on a line, misses bugs that need a sequence simulated (LR-0019, held on rep 2).
- Reads the effect `ignore` flag as noise; no model of when cleanup runs (LR-0021).
- Knows complexity in the abstract, not applied to his own JS (`reduce`+spread) (LR-0020).
- Recalls what a tool does, omits when it fails (lesson 7, 10-17); security rules without their attacks (LR-0024).
- Mechanisms decay between sessions (12-03 repeated old misses). Hence the cold-retest opener. Placement holds under a clock (LR-0013).
- Finishes what he starts, but starts too few things (LR-0010). Protocol in `build-exercise`.
- A constraint he states doesn't carry into later design decisions (LR-0007).
- Scenario-phrased requirements don't become tasks; he doesn't ask when stuck (LR-0009, LR-0013).
- Skims prompts and drops stated setup (11-28, his words: "quick reading"; again 12-15 drill 6, 3 items). Have him restate the setup first.
- TanStack: working code, wrong cause: newer requests "cancel" older; no observer model. Says "stale refetches" meaning on mount (wording, LR-0026).
- No model of microtask ordering vs effects; a smooth rewrite isn't a checked one (LR-0011).
- TypeScript strong, generics a miss (Q14). React 19 knowledge current.
- Material read once, without application, falls out within 24 h (LR-0017).
