# State

_Updated 2026-12-09. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
decisions in `MISSION.md` and `career/CAREER.md`. Scores and closed items: `HISTORY.md`._

## Now: NinjaOne re-referral (12-02), top priority

**Applied 12-03 via his friend's referral: Platform & Asset Management** (Sr. SWE, Front End
React). NMS dropped: FedRAMP is a blocker (friend confirmed). Listing detail in `career/CAREER.md`.
First loop (Dec 2025, failed at VP): `career/private/2025-12-ninjaone-first-loop.md`. Stories:
`career/private/2026-12-02-ninjaone-stories.md`. Resume v1.07 sent:
`career/private/[2026v1.07] - NinjaOne - DEV.md`.

The role's core is design system components (React + Storybook), accessible, composable,
extensible UI, React Query, a11y/i18n/responsive, testing. Team owns custom fields, custom
checklists, knowledge bases, apps/services, software licenses, asset discovery. Java backend:
friend says nobody in the org does both; talk-level only, last item.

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
- His "why change" answer out loud, cold. 12-09 HIS CALL: main is company-agnostic; "why here" is
  separate, researched per company (have 2 sentences ready for the NinjaOne VP). Check 4 beats: 7 yrs,
  last 3 leading -> pulled from code, stopped getting better -> game vs sideline -> chose IC knowing
  the cost. 12-09: had beats 3+4; opened "looking for new opportunities" (generic again). Older notes: 12-04: main went generic ("new challenges and
  opportunities"), dropped pulled-from-code, sideline and "haven't worked at that scale". Why-not-EM
  good but repeated "sideline" and dropped the Staff line. 12-05 (typed): pulled-from-code and
  sideline back; dropped 7 yrs/3 leading and the whole why-NinjaOne close (scale); opened with
  "things I didn't like" (invites the politics follow-up). Retest main first next session.

**Prep plan, in loop order** (recruiter -> manager live code -> 2 devs debug -> VP). One per session:
2. ~~Reasons for changing~~ FINAL v1 done 12-03 (main + 5 follow-ups, his words). Weakest live:
   the "less-experienced manager" one (first take defensive). Why-NinjaOne still generic.
2b. ~~Listing + product brief~~ done 12-03 (`career/private/2026-12-03-ninjaone-platform-asset-listing.md`).
   Why-NinjaOne stays scale + learning (his call; no team line). Open: his 30 s teach-back of custom fields (asked 12-03).
3. **Next: `exercises/0013-query-drills` drill 5 (cancellation: `signal` into fetch). Not started;
   paused 12-09 at his request.** 12-09 also: taught index-key (instances matched by key; props move,
   state/DOM stays) and rebase (new parent -> new hash; merge vs rebase; shared = someone has your
   commits, incl. epic branch, stacked branches, squash-merge) from the mechanism; both retest cold
   next session. Open check he skipped: controlled inputs (`value={item.text}`) + index keys, does the
   text land on the wrong row? (No: value comes from props; focus/own state would still be wrong.) Drill 4 done 12-09: logic right 1st try; passed
   `q=` to a `query` prop (tsc fail, uncontrolled input; Vite hid it); notice answer had "own cache
   entry" but not "component reads only its current key's entry" until prompted (same gap as drill 2).
   Drill 3 done 12-09 on 2nd try (Done-when verified
   vs data: Beowulf first, C# in Depth last, 31 available). 1st try: useMemo after early return
   (hooks crash on fresh load; HMR cache hid it), `data.sort` mutated the query cache (the stated
   rule), "Available only" built as a sort option, not a checkbox (spec-to-task miss, LR-0009). Drill 2 done 12-06 (Done-when verified by him:
   one Fantasy request; no Loading on switch). Needed: didn't know URLSearchParams (learned from
   MDN); first sentence missed stale-cached-shows-at-once + background refetch, and gcTime
   eviction (taught); comment explains staleness but not that the key is the cache entry's identity.
   Drill 1 done
   committed 12-04 (teach-back: fetch is triggered by a subscriber/refetch/invalidation on a stale
   entry, not staleness alone; data persists through a failed refetch, so `isError` before data).
   Drills 3-6 one by one; I check each against its "Done when". Grade with `grade-exercise` at the end.
3b. Then **Exercise A = `exercises/0014-book-catalog`**: 60 min, no AI, 8 chained bugs (fetch
   URL/body, encoding, derived rows via effect + in-place sort, string comparator, stale search
   deps, debounce, race, searching state). Built + verified red/green, light+dark, 12-03.
4. Exercise B: edit/add with React Hook Form + useMutation + invalidateQueries (timed out here
   last time); faster-list answers: debounce, useDeferredValue, virtualization.
5. Design system, from zero: accessibility tree, roles/names/states, focus management, keyboard
   patterns (APG); then a timed build of one composable accessible component (compound
   components or slots, controlled/uncontrolled, forwarded props/ref), a Storybook story and an
   RTL test by role. His Storybook is ~3 yrs old: claim only that.
6. i18n + responsive, talk-level: Intl (dates, numbers, plurals), string extraction, text
   expansion and RTL, logical CSS properties, container vs media queries.
7. VP round: 5 stories out loud with results, Director line, Claude Code answer. "Lead
   cross-team initiatives" is in the listing: have one story for it.
7b. Own-work deep dive; he re-reads his own code first (never taught from VEERUM code), explains,
   I probe: MCP assistant (60 s answer in Geomagical debrief), PDF viewer (react-pdf + canvas,
   why canvas), TTI refactor (what changed), AI Playwright skill, 360° viewer (krpano hotspots,
   `spheretoscreen` or own math), shadcn library (design-system angle now), advanced search, his
   Node/Express endpoint work. Can't explain in 2 min -> reword.
8. AI-assisted exercise with CLAUDE.md + a hook (so he has used hooks).
9. Refreshers: Playwright POM, testing philosophy (what to test, by role, not implementation).
10. Last, only if time: Java backend talk-level (Spring Boot REST mapped onto his Express).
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
