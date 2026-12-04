# After the drills: exercise 0013

Paste back:

1. The model, in your words (3 lines): what the cache is keyed by, what triggers a fetch, and what
   `staleTime: 60_000` changed in drill 2.
2. Your final `src/api.ts` and `src/Catalog.tsx`.
3. For each drill, the screen output and log lines its done-condition asks for.
4. Your answers to the four **Notice** questions (drills 1, 4, 5, 6) and the drill 2 sentence.
5. Which doc page you had to read twice, and what you still couldn't find.

## What each one checks

- **Drill 1 (error order):** after a failed refetch, `data` still holds the last good list,
  because TanStack keeps it alongside the error. So `if (data) rows; else if (isError) ...`
  shows stale rows during an outage. Check `isPending`, then `isError`, then render the data.
- **Drill 2 (key as identity):** one Fantasy request. The second visit read a cache entry that
  was still fresh (`staleTime` 60 s). With the library default (`staleTime: 0`) it would show the
  cached rows instantly **and** refetch in the background.
- **Drill 3 (derived data):** rows computed in render, with the copy before the sort. An effect
  that writes `rows` state passes the screen check but fails the `useEffect` check. It's the
  exact bug shape in Exercise A.
- **Drill 4 (keys beat races):** the late `d` answer lands in the `d` entry. The component reads
  the `dune` entry. Nothing to guard.
- **Drill 5 (StrictMode):** dev-only double mount. The first subscription unsubscribes, its
  query goes inactive, and the signal aborts it. The second mount fetches again.
- **Drill 6 (invalidation):** `onSuccess: () => queryClient.invalidateQueries({ queryKey:
  ["books"] })`, prefix match. Calling `invalidateQueries` in the click handler right after
  `mutate()` starts the GET while the POST is in flight, so it reads the old count, and the log
  times show it. Active queries refetch now. Inactive ones are marked stale and refetch when
  next shown, which is why *All genres* fetches on the switch.

## Checklist (each row stands alone)

- [ ] Drill 1 (first query): render order is `isPending` → `isError` → data.
- [ ] Drill 2 (keys): genre is in the query key, and the log shows one Fantasy request.
- [ ] Drill 3 (derived rows): no `useEffect`, no rows state, `data` copied before sorting.
- [ ] Drill 4 (search): term in the key, `keepPreviousData`, `Searching…` from `isFetching`.
- [ ] Drill 5 (cancellation): `signal` passed from the `queryFn` context to `fetch`.
- [ ] Drill 6 (borrow): invalidation in `onSuccess`, by the `["books"]` prefix.
