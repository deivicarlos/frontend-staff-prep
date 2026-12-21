# Learning records index

One line per record. Open a record only when its area is on the table. Add a line whenever a
new record is written.

| # | Area | Finding |
| --- | --- | --- |
| [0001](0001-starting-position.md) | kickoff | 2 years out of code. Starting point unmeasured. |
| [0002](0002-calibration-results.md) | calibration | 11/20. Hooks 1/4, React 19 3/4, TypeScript 3/4: he reads well but doesn't ship. |
| [0003](0003-identity-is-the-gap.md) | identity, retrieval | Identity (key/queryKey/deps) confirmed three ways. His gap is retrieval, not knowledge. |
| [0004](0004-lesson-2-retrieval.md) | lesson design | 5/6. My retrieval check didn't re-test the lesson's own claim. |
| [0005](0005-cleanup-is-keyed-to-timers.md) | effects cleanup | He applied cleanup to timers but not to requests. Identity mostly closed. |
| [0006](0006-requirements-fell-out-of-memory.md) | exercise protocol | Requirements fell out of working memory under the clock. Reps work. |
| [0007](0007-constraints-do-not-travel.md) | system design | Process gap: a constraint he stated doesn't carry into later decisions. |
| [0008](0008-cleanup-closed-transfer-is-the-axis.md) | cleanup, transfer | Cleanup closed. What doesn't transfer is technique onto new surfaces. |
| [0009](0009-the-re-read-is-the-load-bearing-step.md) | completion, a11y | The re-read step is the one that matters. Scenario requirements don't become tasks. ARIA misplaced. |
| [0010](0010-completion-closed-the-cost-moved-to-triage.md) | triage, recall | Completion closed. The cost moved to triage and API lookups. Retired the midpoint alarm. |
| [0011](0011-placement-is-the-thin-layer.md) | placement, event loop | Right parts, wrong place. Microtask ordering gap. A smooth rewrite isn't a verified one. |
| [0012](0012-reweight-to-what-screens-grade.md) | direction | Reweighted to what screens actually grade. ARIA dropped. AI engineering added as phase 2. |
| [0013](0013-placement-lands-scenario-still-does-not.md) | placement, TanStack, scenarios | Async placement transferred. Invalidation scope (prefix) missed. Scenario requirement unconverted a third time. |
| [0014](0014-auth-the-browser-model-is-missing.md) | auth, CSRF, CORS | Names BFF but can't defend it. No model of when cookies are sent or what CORS does. Drill 2/5. |
| [0015](0015-from-zero-and-a-security-track.md) | direction | Every lesson starts from zero (his rule). Security/AuthN/AuthZ becomes a zero-to-hero track. |
| [0016](0016-preflight-closed-csp-and-layers-open.md) | CORS, preflight, CSP, BFF | Preflight closed after teaching the reason (4 rounds). CSP and layered answers open. Questions must use only taught concepts. |
| [0017](0017-internals-and-inp-cold-misses.md) | CSP, INP, internals, key | Preflight held overnight. Internals/INP 2.5/7 cold, read-once material fell out in 24 h. Typed mocks dropped (his call). |
| [0018](0018-gr-round-1-was-js-fundamentals.md) | GR round 1, JS fundamentals | Round 1 probed key (held), `this` (confused with scope), `==` (loose wording). Round 2 = code review/predict. Security track paused. |
| [0019](0019-review-finds-lines-not-sequences.md) | code review, effects | 0006: 4/7. Finds single-line bugs; misses stale closure, race, error path (need time simulated). No impact statements. |
| [0020](0020-complexity-not-applied-to-own-code.md) | algorithms, complexity, triage | 0008: 1/6. isPalindrome correct but copies; `reduce`+spread O(n²) unseen in his own feed (273 ms vs 1.2 ms). React placement right. Built one area, buzzer notes skipped. |
| [0021](0021-ignore-flag-read-as-noise.md) | code review, effects, cleanup | 0007: 1/3. Asked for abort to fix the race it already prevents. No model of when cleanup runs. Reached 3 of 6 blocks. |
| [0022](0022-cors-read-as-a-filter-in-front-of-the-server.md) | CORS, preflight, cookies | Lesson 11: check 1/5, cold retest 10-28 1/5, 10-29 5/5 (S1 cleared). Preflight applied to every request, CORS placed before the server. LR-0016's preflight close didn't hold. Repair before S2. |
| [0023](0023-a-returned-cleanup-nobody-calls.md) | hooks, refs, cleanup | 0010 cold retest: 9/13 (10-28: 6/13). #3 guard held. #2 1/4 again: returns a cleanup from a plain callback; ref pattern not retrieved. |
| [0024](0024-session-rules-without-their-attacks.md) | AuthN, sessions, password storage, CORS | Lesson 12: check 2/4. Rules recalled without attacks (0/4 named); fixation never named; salt/one-way dropped. S1 link-vs-CORS decayed (warm-up 0/1). |
| [0025](0025-cors-credited-with-every-blocked-read.md) | CSRF, XSS, CSP, CORS | Lesson 13: check 3/4. "Blocked by CORS" on navigations x3 (LR-0024 coaching didn't hold). XSS spotted by API, missed from payload. CSP, Fetch Metadata: no model. Lax held. |
| [0026](0026-query-fetches-modelled-on-time-not-observers.md) | TanStack Query, cache, observers | 0013: 6/6 code, mechanism 1/4 unprompted. 0014 (12-20): 6/8, wrong cause on 3 passes; copy-before-sort and keepPreviousData not retrieved under clock. Newer requests "cancel" older; no observer model (drills 2, 4, 5). "Stale refetches" was wording (he means on mount), revised 12-15. |
