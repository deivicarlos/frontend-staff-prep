# TanStack fetches modelled on time and on "a newer request", not on observers

2026-12-15, 0013 drills 5-6 and paste-back. Checklist 6/6; mechanism answers 1/4 unprompted.

## Finding

He builds working code, then explains it with two wrong causes:
1. **Time triggers fetches:** "when staleTime passes, data is refetched" (retest), "a fetch is triggered
   if the data is stale" (paste-back). Also 12-04 drill 1. Staleness only makes an entry *eligible*; a
   trigger (mount/key change, focus, reconnect, invalidate, refetch) starts the fetch.
2. **Requests cancel requests:** StrictMode abort and the `d` abort both explained as "the newer fetch
   cancels the older". Real cause: the entry lost its last observer (unmount, or the component's key moved).

Same root as the drill 2 and 4 prompts: no model of the **observer** (a mounted component subscribed to
one key's entry). Interview risk: React Query is a core listing item; "stale data refetches itself" is a
tell.

## Revised 12-15 after his pushback

Finding 1 is **wording, not model**: he says "stale data is refetched" meaning "when a component
requests it"; he knows no timer runs, and argued it from gcTime. Open: whether "requested" includes a
re-render reading `data` (it doesn't; only a new observer: mount or key change). Interview risk stays:
the short phrasing sounds time-driven, so say "refetched on mount if stale". Finding 2 stands.

## What to do

- Retest cold, one per opener: (a) "what starts a fetch?", (b) "why was `q=d` aborted when nothing
  unmounted?", (c) "same entry vs filter match".
- Exercise B (mutation + RHF) reuses this: ask for the observer explanation of every refetch in its log.

## Addendum 12-20: 0014 under a clock (6/8)

Working code, wrong buzzer cause on 3 of 6 passes: encoding fix credited to "q in the key"; race fix
credited to the abort signal (real cause: one cache entry per key); "sorted cached results" written as the
fix for 3/4 when it is the cache-mutation bug. Two 0013 techniques not retrieved under the clock:
`[...arr].sort` (drill 3) and `keepPreviousData` + `isFetching` (drill 4). Next: in Exercise B, make
him write the cause of each fix before moving on, and check it against the log.

12-20 keepPreviousData: "on every refetch the data was cleared". Same gap: no per-key entry/observer model.
