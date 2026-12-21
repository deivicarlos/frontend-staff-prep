# State

_Updated 2026-12-20. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
decisions in `MISSION.md` and `career/CAREER.md`. Scores and closed items: `HISTORY.md`._

## Now: NinjaOne UI Architecture role (new target 12-15), top priority

**12-15: Platform & Asset Mgmt discarded** (manager wants US-based). **New: Senior UI Software
Engineer, UI Architecture team** (posted 12-15): cross-cutting design system, perf, a11y, i18n,
web app framework, and shaping the team's AI-tool use (repo context/rules, tests, review). Listing:
`career/private/2026-12-15-ninjaone-ui-architecture-listing.md`. Same US-only + no-sponsorship
wording as the dropped role, but **12-16: friend reached the manager: 2 openings, one US-based, one
can be Canadian. Friend referred him.** **12-18: recruiter (Traci Martin, Principal Technical Recruiter)
invited him to a Zoom screen, cameras on, no blurred/virtual background; he sent availability, date TBD.**
Last time the recruiter screen had tech basics (virtual DOM, rebase, == vs ===). **Screen prep, done 12-18 (re-run main+why-here out loud before the call):** rebase cold, why-change v3, why-NinjaOne line, comp (ask hire type + currency FIRST; then "upper part of
the posted range"; CAD 185k is only ~bottom of their USD band, don't anchor on it; floor CAD 180k; 12-18 he
assumed contract, led with 401k/insurance costs; argue experience, cost math only if contractor), Director line (12-18 cold: honest, no defensiveness; fix: say "officially Director of Software Automation" first), questions for her (his cut 12-18): hire type (EOR/contractor), team size, what the manager wants most in this hire. Team scope + hours -> hiring manager. **Paid in USD (he confirmed 12-18).** Product question: he picks one hook from `career/private/2026-12-18-ninjaone-research.md` (Katana AI/MCP strongest), I check it. **Next session: Exercise B (item 4).** Not known: hire type (contractor/EOR). Pay is USD.
First loop (Dec 2025, failed at VP): `career/private/2025-12-ninjaone-first-loop.md`. Stories:
`career/private/2026-12-02-ninjaone-stories.md`. Resume v1.07 (written for Platform, **sent as is for this role 12-16**; don't resend, cover the gaps out loud): `career/private/[2026v1.07] - NinjaOne - DEV.md`.

**Every session opens with (his ask, 12-03), ~8 min, before new material:**
- Cold retest, 5 min, from the misses list; ONE question per turn, scoped exactly (his ask 12-09:
  the memo question said "parent render", then I graded context/own-state as misses). Drop an item
  after 2 clean cold passes on different days. List (passes): rebase at recruiter depth (his call 12-18: screen won't go deep): replay on top of main, new hashes, linear, main untouched, only on your own branch (1, 12-18; pull-duplicates mechanism explained 12-18, out of scope); staleTime vs gcTime
  (1, 12-15 scenario clean; definitions wrong again 12-20: gcTime missing "only once inactive"); when does a
  memo component still re-render (0; 12-20 my question was mis-scoped, withdrawn; re-ask NEUTRAL: "when does
  a React.memo component still re-render?", want both halves); key change = remount (1, 12-20; say cleanup then setup). NEW 12-15 (LR-0026):
  re-render vs mount: does reading stale `data` fetch? (no); why `q=d` aborted (observer left the key); same entry
  (exact hash) vs filter match (prefix/subset). Dropped 12-15: index-key (2). Never list answers next to topics.
- His "why change" answer out loud, cold. 12-15 v3, his words, in `career/private/2026-12-03-reasons-for-change.md`
  (bottom). Check: 7+ yrs at VEERUM, proud of what I built -> role changed (stand-ups, releases, day-to-day
  management) -> away from hands-on, stopped learning -> building is where I'm most impactful, want hands-on
  -> one why-here line. Must NOT say: "new challenges/opportunities", "nothing exciting to work on",
  "stopped being challenged" (flight-risk signals). "Choice, knowing the cost" only if asked about leading. 12-18 cold: main answer passed (no banned
  phrases) but no concrete "what changed"; why-here rambled ~half the answer, said "thousands", "Ninja",
  "keep learning" 3x. Target why-here: scale + friend's word on the team. His call 12-18: says "thousands", never a number (don't re-raise).
  12-20: main passed with concrete change (stand-ups, releases); why-here still ~half, "keep" x5. Gave him a 2-sentence why-here.

**Prep plan, in loop order** (recruiter -> manager live code -> 2 devs debug -> VP). One per session.
Done: 2 reasons for change (FINAL v1 12-03). 2b Platform brief is moot (role discarded 12-15).
Re-weighted 12-15 for UI Architecture: items 5, 6, 8 are now core, not talk-level. Drill notes 1-4 in `HISTORY.md`, "2026-12-09".
3. ~~0013 query drills~~ done 12-15, 6/6 code, mechanism gap -> LR-0026 (`exercises/0013-query-drills/EVALUATION.md`).
3b. ~~0014 book catalog~~ done 12-20, 6/8 (missed debounce, Searching; both named). Wrong cause on 3 passes,
   cache sorted in place, no isError (`exercises/0014-book-catalog/EVALUATION.md`, LR-0026 addendum).
4. **Next: Exercise B**. He writes each fix's cause before moving on. Order by cost (cheapest first), cleanup after the clock. Exercise B: edit/add with React Hook Form + useMutation + invalidateQueries (timed out here
   last time); faster-list answers: debounce, useDeferredValue, virtualization.
5. Design system, from zero: accessibility tree, roles/names/states, focus management, keyboard
   patterns (APG); then a timed build of one composable accessible component (compound
   components or slots, controlled/uncontrolled, forwarded props/ref), a Storybook story and an
   RTL test by role. His Storybook is ~3 yrs old: claim only that.
6. i18n + responsive, **core for this role** (works with a localization team): Intl (dates, numbers, plurals), string extraction, text
   expansion and RTL, logical CSS properties, container vs media queries.
7. VP round: 5 stories out loud with results, Director line, Claude Code answer. "Lead
   cross-team initiatives" is in the listing: have one story for it.
7b. Own-work deep dive (project list in `HISTORY.md`, "2026-12-15"). Can't explain in 2 min -> reword.
8. AI-assisted exercise with CLAUDE.md + a hook (so he has used hooks). **Core: listing asks him to
   shape team AI use (shared repo rules, tests, review).** Also front-end perf (load, CWV, profiling).
9. Refreshers: Playwright POM, testing philosophy (what to test, by role, not implementation).
10. Java backend: dropped (not in this listing).
Homework: Snyk details from his PR history (library, delay, who decided).

Parked until NinjaOne is done (`HISTORY.md`, "Parked 2026-12-02"): security track S1–S8 (table
there), S2+S3 retest, GR warm-ups, 0012, weekly rhythm, system design, old queue, open items.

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
