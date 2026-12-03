# State

_Updated 2026-12-02. Plan re-set 2026-09-24 ([LR-0012](learning-records/0012-reweight-to-what-screens-grade.md));
decisions in `MISSION.md` and `career/CAREER.md`. Scores and closed items: `HISTORY.md`._

## Now: NinjaOne re-referral (12-02), top priority

Two Senior FE listings (NMS UI; Platform & Asset Mgmt); detail in `career/CAREER.md`. First loop
(Dec 2025, failed at VP): `career/private/2025-12-ninjaone-first-loop.md`. Stories:
`career/private/2026-12-02-ninjaone-stories.md`.

**Resume v1.07** final 12-02: `career/private/[2026v1.07] - NinjaOne - DEV.md` (Drive is the source
of truth). He sends it to his friend; friend checks the NMS FedRAMP clause with the manager.

**Prep plan, in loop order** (recruiter -> manager live code -> 2 devs debug -> VP). One per session:
1. Screen basics, cold quiz: merge vs rebase; render/reconcile/commit; == coercion; useMemo vs
   React.memo; keys; fetch (method, headers, JSON.stringify body, signal, res.ok).
2. NinjaOne product, 20 min, then why-NinjaOne out loud (pull not push; never money).
3. Exercise A, 60 min, no AI, ORIGINAL domain (never their challenge; he has a copy): debug a
   broken React Query list app: fetch bugs, filters as derived data, search, sort.
4. Exercise B: edit/add with React Hook Form + useMutation + invalidateQueries (timed out here
   last time); faster-list answers: debounce, useDeferredValue, virtualization.
5. NMS angles: polling (refetchInterval), stale data, long-running jobs.
6. VP round: 5 stories out loud with results, Director line, Claude Code answer.
6b. Own-work deep dive; he re-reads his own code first (never taught from VEERUM code), explains,
   I probe: MCP assistant (60 s answer in Geomagical debrief), PDF viewer (react-pdf + canvas,
   why canvas), TTI refactor (what changed), AI Playwright skill, 360° viewer (krpano hotspots,
   `spheretoscreen` or own math), shadcn library, advanced search, his Node/Express endpoint work (rare; refresh from his PRs). Can't explain in 2 min -> reword.
7. AI-assisted exercise with CLAUDE.md + a hook (so he has used hooks).
8. Talk-level refreshers: Playwright POM, Storybook, a11y (semantic HTML first, focus, axe).
Homework: Snyk details from his PR history (library, delay, who decided).

Parked until NinjaOne is done (all in `HISTORY.md`, "Parked 2026-12-02"): S2+S3 cold retest,
GR carry-over warm-ups incl. hook drill #2, exercise 0012, weekly rhythm + system design track,
the old queue, open items (DDD reading, generics, invalidateQueries prefix).

## Security, AuthN and AuthZ: zero to hero (his ask, 2026-10-08)

For system design rounds and Staff discussions. One lesson per session, from zero, each ending in
a cold retrieval check against a clock. Sources: `RESOURCES.md` auth section; fetch RFC 9700 and
OWASP API Top 10 before S5 and S7.

| # | Lesson | Status |
|---|---|---|
| S1 | How the browser talks to servers: origins, cookies, SOP, CORS, the two gates | lesson 11: 1/5; retests 10-28 1/5, 10-29 5/5 (LR-0022). Cleared |
| S2 | AuthN from zero: password hashing, server sessions (ID, store, fixation, timeouts, logout), MFA/passkeys | lesson 12: 2/4 (LR-0024); retest parked |
| S3 | Attacks on a logged-in user: XSS, CSRF, cookie flags, CSP. [Lesson 6](lessons/0006-the-browser-attaches-the-cookie.html) exists: retake or rebuild after S1–S2 | lesson 6: 2/5 (LR-0014); lesson 13: 3/4 (LR-0025); repaired 11-28; retest parked |
| S4 | Tokens: JWT, signing and validation, sessions vs JWT, access + refresh, revocation | |
| S5 | OAuth 2 and OIDC: delegation, roles, Code + PKCE, ID vs access token, SSO | |
| S6 | SPA login architectures: BFF, token-mediating backend, browser client, server sessions | |
| S7 | AuthZ: RBAC/ABAC/ReBAC, enforce on the server, scopes vs permissions, multi-tenancy, BOLA | |
| S8 | Staff synthesis: auth in a design round, out loud, against a clock; one reference sheet | |

His setup (Node BFF, Passport + Auth0, express-session) only places him; never teach VEERUM's code.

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
- Knows complexity in the abstract, doesn't apply it to his own JS (`reduce`+spread) (LR-0020).
- Recalls what a tool does, omits when it fails (lesson 7, 10-17); security rules without their attacks (LR-0024).
- Placement of request-effect parts holds under a clock (LR-0013).
- Finishes what he starts, but starts too few things (LR-0010). Protocol in `build-exercise`.
- A constraint he states doesn't carry into later design decisions (LR-0007).
- Scenario-phrased requirements don't become tasks; he doesn't ask when stuck (LR-0009, LR-0013).
- Skims prompts and drops stated setup (11-28, his words: "quick reading"). Have him restate the setup first.
- No model of microtask ordering relative to effects (LR-0011).
- A smooth rewrite isn't a checked one. Ask for evidence (LR-0011).
- TypeScript strong, generics a miss (Q14). React 19 knowledge current.
- Material read once, without application, falls out within 24 h (LR-0017).
