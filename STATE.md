# State

_Updated 2026-12-15. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
decisions in `MISSION.md` and `career/CAREER.md`. Scores and closed items: `HISTORY.md`._

## Now: NinjaOne UI Architecture role (new target 12-15), top priority

**12-15: Platform & Asset Mgmt discarded** (manager wants US-based). **New: Senior UI Software
Engineer, UI Architecture team** (posted 12-15): cross-cutting design system, perf, a11y, i18n,
web app framework, and shaping the team's AI-tool use (repo context/rules, tests, review). Listing:
`career/private/2026-12-15-ninjaone-ui-architecture-listing.md`. Same US-only + no-sponsorship
wording as the dropped role: **friend asks the manager 12-16; Canada eligibility is question one.**
First loop (Dec 2025, failed at VP): `career/private/2025-12-ninjaone-first-loop.md`. Stories:
`career/private/2026-12-02-ninjaone-stories.md`. Resume v1.07 (written for Platform; re-tune
keywords for this listing if it goes ahead): `career/private/[2026v1.07] - NinjaOne - DEV.md`.

**Every session opens with (his ask, 12-03), ~8 min, before new material:**
- Cold retest, 5 min, from the misses list; ONE question per turn, scoped exactly (his ask 12-09:
  the memo question said "parent render", then I graded context/own-state as misses). Drop an item
  after 2 clean cold passes on different days. List (passes): index-key mechanism (1; 12-09 partial:
  had the shift, but said the typed text follows the data; DOM/state stays with the position); rebase:
  new parent -> new hash, main untouched, teammate's old commits diverge, plain pull duplicates
  (0; 12-09 had only "new hash"); staleTime vs gcTime (0; 12-09: said stale data is refetched
  "instead of" used; misses stale-shown-at-once + background refetch, same as drill 2; gcTime right,
  but blurred it with staleness); what memo can't block: context, own state (0, new 12-09); key change
  = remount not re-render (0, new 12-09). Dropped 12-09: fetch why (2), memo/Object.is (2).
  Earlier drops: useEffect after paint, `==`.
- His "why change" answer out loud, cold. 12-15 HIS CALL: main answers "why change jobs", no
  manager-vs-IC frame (resume says Lead SWE); the "choice, knowing the cost" line moves to a follow-up
  for "moving away from leading?". Draft v2 in `career/private/2026-12-03-reasons-for-change.md`.
  v2 (career recap) rejected by him as not direct. Beats now (v3, 3 sentences): 7 yrs, not stretching
  me -> drifted to coordinating -> want hands-on, get better -> why-here line. No recap of years.
  12-15 (old version): had 3 of 4 beats; no 7 yrs, hedged "three or so, four".

**Prep plan, in loop order** (recruiter -> manager live code -> 2 devs debug -> VP). One per session.
Done: 2 reasons for change (FINAL v1 12-03). 2b Platform brief is moot (role discarded 12-15).
Re-weighted 12-15 for UI Architecture: items 5, 6, 8 are now core, not talk-level. Drill notes 1-4 in `HISTORY.md`, "2026-12-09".
3. **Next: `exercises/0013-query-drills` drill 5 (cancellation: `signal` into fetch). Not started;
   paused 12-09 at his request.** Then drill 6; I check each against its "Done when"; grade with
   `grade-exercise` at the end. Recurring drill gap: "the key is the cache entry's identity; the
   component reads only its current key's entry" (needed prompting in drills 2 and 4).
   12-09 taught from the mechanism: index-key (instances matched by key; props move, state/DOM stays)
   and rebase (new parent -> new hash; merge vs rebase; shared = someone has your commits, incl. epic
   branch, stacked branches, squash-merge). Both retest cold. Open check he skipped: controlled inputs
   (`value={item.text}`) + index keys, wrong row? (No: value from props; focus/own state still wrong.)
3b. Then **Exercise A = `exercises/0014-book-catalog`**: 60 min, no AI, 8 chained bugs (fetch
   URL/body, encoding, derived rows via effect + in-place sort, string comparator, stale search
   deps, debounce, race, searching state). Built + verified red/green, light+dark, 12-03.
4. Exercise B: edit/add with React Hook Form + useMutation + invalidateQueries (timed out here
   last time); faster-list answers: debounce, useDeferredValue, virtualization.
5. Design system, from zero: accessibility tree, roles/names/states, focus management, keyboard
   patterns (APG); then a timed build of one composable accessible component (compound
   components or slots, controlled/uncontrolled, forwarded props/ref), a Storybook story and an
   RTL test by role. His Storybook is ~3 yrs old: claim only that.
6. i18n + responsive, **core for this role** (works with a localization team): Intl (dates, numbers, plurals), string extraction, text
   expansion and RTL, logical CSS properties, container vs media queries.
7. VP round: 5 stories out loud with results, Director line, Claude Code answer. "Lead
   cross-team initiatives" is in the listing: have one story for it.
7b. Own-work deep dive; he re-reads his own code first (never taught from VEERUM code), explains,
   I probe: MCP assistant (60 s answer in Geomagical debrief), PDF viewer (react-pdf + canvas,
   why canvas), TTI refactor (what changed), AI Playwright skill, 360° viewer (krpano hotspots,
   `spheretoscreen` or own math), shadcn library (design-system angle now), advanced search, his
   Node/Express endpoint work. Can't explain in 2 min -> reword.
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
- Mechanisms decay between sessions: 12-03 repeated old misses (memo Object.is 10-17, `==` 10-16,
  useEffect vs paint x3). Hence the cold-retest opener. Placement holds under a clock (LR-0013).
- Finishes what he starts, but starts too few things (LR-0010). Protocol in `build-exercise`.
- A constraint he states doesn't carry into later design decisions (LR-0007).
- Scenario-phrased requirements don't become tasks; he doesn't ask when stuck (LR-0009, LR-0013).
- Skims prompts and drops stated setup (11-28, his words: "quick reading"). Have him restate the setup first.
- No model of microtask ordering vs effects; a smooth rewrite isn't a checked one (LR-0011).
- TypeScript strong, generics a miss (Q14). React 19 knowledge current.
- Material read once, without application, falls out within 24 h (LR-0017).
