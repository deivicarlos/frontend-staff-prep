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

## What to do

- Retest cold, one per opener: (a) "what starts a fetch?", (b) "why was `q=d` aborted when nothing
  unmounted?", (c) "same entry vs filter match".
- Exercise B (mutation + RHF) reuses this: ask for the observer explanation of every refetch in its log.
