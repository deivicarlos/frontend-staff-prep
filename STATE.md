# State

_Updated 2026-12-03. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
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
- Cold retest, 5 min, from the misses list; drop an item after 2 clean cold passes on different
  days. List: POST fetch typed (method, headers, stringify, signal, res.ok + why: fetch rejects
  only on network/abort); when memo fails (new refs, Object.is); `==` by type, symmetric, null
  rule; useEffect after paint; index-key mechanism; rebase = new commit per commit, not shared.
- Once item 2 has a version: his "why change" answer out loud (dictated), checked against the
  written version. Goal: he can say it in his sleep. The reason itself may change.

**Prep plan, in loop order** (recruiter -> manager live code -> 2 devs debug -> VP). One per session:
1. ~~Screen basics cold quiz~~ done 12-03, 0/6 clean (HISTORY); misses feed the opener.
2. **Reasons for changing, one or more `career-session`s (his ask, 12-03; next).** He may change
   the reason: rework it first, then pressure-test with VP follow-ups (why leave Director, why IC,
   why now, why not EM, won't you get bored, why NinjaOne). First loop failed at VP on a thin
   why-IC (`career/CAREER.md`). Pull not push; never money. Write the final version to
   `career/private/`; from then on it's in every opener.
2b. NinjaOne product, 20 min, this team's surfaces (custom fields, checklists, KB, licenses).
3. Exercise A, 60 min, no AI, ORIGINAL domain (never their challenge; he has a copy): debug a
   broken React Query list app: fetch bugs, filters as derived data, search, sort.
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
