# 0014 book catalog: evaluation (2026-12-20)

60 min, no AI. Graded from the diff, then **every done-condition re-run in headless Chromium** (Playwright),
per his ask 12-20. Browser results matched the code read on all 8.
`tsc -b`: only 6 unused-variable errors (dead `useEffect`, `byKey`, `searchResults`, `rows`). Vite runs anyway.

## Score: 6/8, both misses named

| # | Score | Evidence | His buzzer cause |
| --- | --- | --- | --- |
| 1 loads | 1 | `URLSearchParams` skips `all`; `.items` unwrapped | "wrong url" (half: `.items` fix unnamed) |
| 2 encoding | 1 | `URLSearchParams` encodes `+` / `#` | "added q to query keys": wrong cause |
| 3 sort reacts | 1 | `useMemo` over `[data, sort, onlyAvailable]`, no effect/state | "sorted cached results" |
| 4 numeric sort | 1 | `a.year - b.year` | same line as 3 |
| 5 genre | 1 | `["books", { genre, q }]` | right |
| 6 debounce | 0 | browser: 7 requests for `tolkien` (6 aborted) | named, right fix |
| 7 race | 1 | one entry per term, so `d` can't overwrite `dune` | "abort signal": hygiene, not the cause |
| 8 Searching | 0 | browser at +1s after `d`: *Loading…*, "0 books", "No books match.", 0 rows | named, no fix |

## Placement and hygiene

- **`res.sort()` mutates the TanStack cache array** (`res` is `data` when *Available only* is off).
  He did `[...results].sort` in 0013 drill 3, 12-09; it didn't come back under a clock.
- **No `isError` branch** (browser: outage on, genre Fantasy, log `500`, screen "0 books / No books match."). An error now reads as "0 books / No books match", which is the same
  symptom-hider as the original, one step on.
- `Results` declared inside the render: a new component type on every render, so the list remounts.
- 8 was the cheapest item (`placeholderData: keepPreviousData` + `isFetching`), and he wrote that exact
  code in 0013 drill 4.
- Time went to removing dead code, which no done-condition needed.
- Clock (his account): skipped 6 on purpose (knew it was debounce, named it), did 7, clock ran out. Never
  reached 8. Lesson: order by cost, so the 2-line item goes before the race; cleanup goes after the clock.

## Finding

The code is right and the explanation is wrong on 3 of 6 passes (2, 7, and 3/4 naming the bug as the fix).
That's the LR-0026 pattern, now under a clock. Two 0013 techniques (copy before sort, keepPreviousData)
weren't retrieved. See LR-0026 addendum.

## Post-timer (12-20, not scored): 8/8 in the browser

- 6: `useDebounce(q)` (250 ms, `clearTimeout` in cleanup), debounced term in the key, input bound to raw `q`. Log: one `q=tolkien`. Right placement.
- 8: `keepPreviousData` + `isFetching` next to the box. Browser: 42 rows stay with `Searching…` until the `d` answer, then it's gone.
- Still open: cache sorted in place; no `isError`; the Loading state was removed entirely, so the first 400 ms show
  "0 books / No books match." (browser, +150 ms); `Results` declared inside the render.
- 12-20 later: `useDebounce` reviewed, correct (immediate first value, timer cleared on change and unmount). Title sort copies;
  **year sort still `res.sort` in place**. `isError` message added, but it renders alongside "0 books / No books match."
  (browser, outage on). His dev server on 5173 was serving stale code; checked on a fresh one.
- 12-20 final: all post-timer items fixed and browser-checked: both sorts copy; one loading/error/results branch
  (first load shows only `Loading…`; error replaces results); `Results` inlined (a row's DOM node survives re-renders:
  no remount); `tsc -b` clean. 8/8. **Closed.**

