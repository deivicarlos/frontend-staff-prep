# After the timer: exercise 0014

Reload, re-run each done-condition in the browser now, and **paste what you see**: the log
lines, plus the rows or count where the condition is about the screen. Don't tick boxes. A
requirement with no pasted output scores 0.

Scoring is binary: 1 if the done-condition passes, 0 if it doesn't. Separately, each
requirement is marked **named** or **silent**, depending on whether your buzzer table says what's
unmet.

## Paste back

For each of the eight: the log lines and the screen output, and your one-line fix from the
buzzer table. Also paste your final `fetchBooks` and the top of `BookCatalog` (the state, queries
and derived rows).

## What each one was

**1 · Catalog never loads: two bugs in a chain, plus a symptom hider.**
- `fetchBooks` always sent `?genre=all`, and the server answers `400 unknown genre: all`. The
  log showed it from the first second.
- The screen said *Loading…* because of `if (isLoading || !data)`: an error leaves `data`
  undefined, so the error looks like loading forever. **The log was the clue, not the screen.**
  An error branch (`isError`) is the honest fix for that line.
- Once the 400 is fixed, the page crashes with `filtered.sort is not a function`. The body is
  `{ items, total }`, and `return res.json()` handed the whole object to code that expected an
  array. The fix is `return (await res.json()).items`. TypeScript didn't catch it because
  `res.json()` returns `any`.

**2 · Encoding: `fetchBooks` built the URL with a template string.** `+` in a query string means
a space, so `C++` arrived as `"C  "` and matched nothing. `#` starts the URL fragment, so `C#`
arrived as `"C"` and matched every title or author containing a c. The fix is `URLSearchParams`
(or `encodeURIComponent`). The log shows `q=C%2B%2B` and `q=C%23`. Building the string by hand
*and* encoding passes too. If one fix covered both 1 and 2 (`URLSearchParams` that skips `all`),
that's the clean version.

**3 · Sorting: two bugs, the second one shows up once the first is fixed.**
1. The rows effect's deps were `[data, searchResults, onlyAvailable]`, with `sort` missing and
   the lint rule disabled over it. Changing the sort didn't run the effect.
2. Adding `sort` still fails with *Available only* unticked. `filtered` **is** `data` (the
   TanStack cache array), `.sort()` sorts it **in place** and returns the same reference, and
   `setRows(sameArray)` makes React bail out with no re-render (`Object.is`). With *Available
   only* ticked, `.filter()` makes a new array, so it "works": that's why the condition says
   unticked. This is the memo `Object.is` miss from the 12-03 quiz, in a new place.

The fix that removes both: **don't store derived rows in state**. Compute them during render
(or `useMemo` over `[data, onlyAvailable, sort]`), and copy before sorting (`[...source]` or
`toSorted`). Then there's no effect, no deps to forget, and no cache mutation.

**4 · Comparator: `String(a[key]).localeCompare(String(b[key]))`.** Years compared as strings:
`"975" > "2019"` because `"9" > "2"`. Beowulf went to the bottom. The fix is a numeric
comparator, `a.year - b.year` (or `localeCompare(..., { numeric: true })`). The comparator
contract: negative, zero or positive.

**5 · Search ignores genre: the search effect.** The deps were `[q]` (lint disabled), so
changing the genre didn't re-run the search, and the effect's `fetchBooks({ genre, q })` only
read the genre at the moment `q` changed. With `searchResults ?? data`, search results replaced
the genre list wholesale. The fix is to put everything the request depends on into one query
key: `["books", { genre, q }]`. Adding `genre` to the effect's deps also passes 5, but leaves 7
broken.

**6 · Debounce.** One request per keystroke. The fix is to debounce the **term** that goes into
the query key (a `useDebounced(q, 300)` hook: `setTimeout` in an effect, `clearTimeout` in the
cleanup). The input stays bound to the raw `q`. Debouncing the `onChange` handler with a
`setTimeout` and no cleanup sends the stale term or every term. The log decides.

**7 · Race: two requests in flight.** `d` takes 2.5 s and `dune` takes 0.3 s, so `dune` answers
first and `d` lands last and overwrites it. The old effect had no `ignore` flag and no abort.
Two passing fixes:
- **Move search into `useQuery`** with the term in the key. Each key has its own cache entry,
  and the component reads the entry for the *current* key, so a late answer for `d` can't
  replace `dune`. Passing `signal` from the `queryFn` context to `fetch` also cancels the old
  request (the log shows `aborted`), which is good hygiene but not required.
- Keep the effect, add `let ignore = false` / `return () => { ignore = true }` (or an
  `AbortController`). This passes 7. It's the LR-0021 pattern: the cleanup runs **before the next
  effect**, so the `d` handler sees `ignore === true`.

Debounce alone doesn't pass: the `d` request was already sent before you paused.

**8 · Searching indicator.** Moving to `useQuery` makes the list drop to *Loading…* (or empty)
on every new term, because a new key has no data yet. The fix is
`placeholderData: keepPreviousData`, which keeps the last key's rows while the new key loads,
and `isFetching` drives `Searching…`. In the effect version, a `pending` state set before the
fetch and cleared in a guarded `finally`.

## Checklist (each row stands alone)

- [ ] Requirement 1 (catalog loads): did the **log** (400) lead the diagnosis, or the screen?
- [ ] Requirement 1 (catalog loads): is there an `isError` branch, or does an error still read as *Loading…*?
- [ ] Requirement 3 (sorting): are the rows derived during render / `useMemo`, or still an effect writing state?
- [ ] Requirement 3 (sorting): is the cache array copied before `.sort()`?
- [ ] Requirements 5–8 (search): is genre + term in **one** query key?
- [ ] Requirement 7 (race): can you say in one sentence why `dune` answered before `d`?
- [ ] Buzzer table (all eight rows): is every unmet requirement **named**?
- [ ] Protocol step 1 (setup restated out loud before the clock): done or skipped?
