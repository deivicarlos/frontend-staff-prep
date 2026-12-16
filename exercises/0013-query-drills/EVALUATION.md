# 0013 query drills: evaluation (2026-12-15)

Drills, untimed, checked one by one against "Done when" (1-4: 12-04 to 12-09; 5-6: 12-15).
Code read from the diff; `tsc -b` clean.

## Checklist: 6/6

| Drill | Score | Evidence |
| --- | --- | --- |
| 1 render order | 1 | `isPending` -> `isError` -> data |
| 2 genre in key | 1 | `['books', genre, query]`; log showed one Fantasy request |
| 3 derived rows | 1 | `useMemo`, `[...results].sort`, no effect/state (2nd try 12-09) |
| 4 search | 1 | term in key, `keepPreviousData`, `isFetching` -> Searching |
| 5 cancellation | 1 | `({ signal }) => fetchBooks(..., signal)` -> `fetch(url, { signal })`; log `q=d` aborted at 28.79s as `q=du` starts |
| 6 borrow | 1 | per-row `useMutation` in `BorrowBtn`; `onSuccess` returns `invalidateQueries(['books'])` (return added after review); POST ends 8.89s, GET starts 8.90s |

Placement: mutation per row is the right place (one `useMutation` + `variables` loses the earlier row on concurrent clicks).

## Mechanism (Notice answers, model paste-back): the gap

- Drill 5 StrictMode: "second fetch aborts the first". Wrong: the unmount leaves the query with no observer.
- Drill 5 `d` aborted: "already one in flight, so the first is cancelled". Wrong: observer moved to the `du` key; `d` went inactive.
- Drill 6 exact-key notice: right after the `staleTime` hint.
- Model paste-back: "a fetch is triggered if the cache is empty or the data is stale". Same miss as 12-04 drill 1 and the 12-15 retest definition.
- Paste-back items 2-4 pointed to the repo/chat; item 5 (doc pages) not answered.

Taught 12-15: hash = exact identity (sorted JSON); filters = prefix (arrays) / subset (objects);
object keys for filters; key factory. Teach-back gave only the filter half.

See LR-0026.
