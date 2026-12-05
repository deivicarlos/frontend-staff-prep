# Exercise 0013: TanStack Query drills (before Exercise A)

**Docs open, no AI, roughly 60–75 min, untimed.** Six small builds, each one growing the same
component, `src/Catalog.tsx`, and the two functions in `src/api.ts`. Each drill names the doc page
to read **before** you write it. Do them in order. Exercise A (`0014`) then tests the same ideas
from memory, against a clock, in broken code.

```sh
npm install
npm run dev
```

Same library catalog as Exercise A. The backend is faked in `src/server.ts`, and its contract is
at the top of that file. The request log at the bottom shows every call. Reload resets
everything. Docs root: https://tanstack.com/query/latest/docs/framework/react/overview

Row format: `Dune · Frank Herbert · 1965 · Sci-fi · 2 available`

## The model, from zero (read this first)

TanStack Query is a **cache that lives outside your components**. Everything else follows from
that.

- The `QueryClient` (in `main.tsx`) holds a map: **query key → cache entry**. An entry holds
  `data`, `error`, a status, and when the data last arrived.
- The key is an array, and it's the entry's **identity**. It's hashed deterministically, so
  `{ genre, q }` and `{ q, genre }` are the same key, but array order matters. Anything the
  request depends on goes in the key.
- `useQuery({ queryKey, queryFn })` **subscribes** your component to the entry for that key.
  When the entry changes, the component re-renders. When the key changes, it subscribes to a
  different entry. No effect, no `setState`.
- A fetch starts when a component subscribes to an entry that is **missing or stale**. Library
  default: data is stale immediately (`staleTime: 0`). **This app sets `staleTime: 60_000`**, so
  data is fresh for a minute and revisiting a key within that minute makes no request. This app
  also sets `retry: false` (the default is 3 retries with backoff) and turns off refetch on window
  focus. Source: _Important Defaults_.
- An entry nobody subscribes to is **inactive**, and it's garbage-collected after 5 minutes
  (`gcTime`).
- `queryFn` receives a `signal` (an `AbortSignal`). TanStack aborts it when the query becomes
  out-of-date or inactive. If you pass it to `fetch`, the request is really cancelled.
- `isPending`: no data yet. `isFetching`: a request is running, including a background refetch
  while old data is still shown. Different things.
- Writes go through `useMutation`. The cache doesn't know a write changed anything until you
  tell it, with `invalidateQueries({ queryKey })`. That **matches by prefix**: `["books"]`
  marks every key starting with `"books"` as stale.

Say these back in your own words before drill 1: what's the cache keyed by, what triggers a
fetch, and what `staleTime` changes.

## The drills

**1 · First query.** _Read:_ Queries, Query Functions.
Write `fetchBooks()` in `api.ts` (`GET /api/books`, throw when the response isn't ok, return the
`items` array), then show the list with `useQuery({ queryKey: ["books"], ... })`. Add a
**Refetch** button that calls `refetch()`.
**Done when:** the page shows `Loading…`, then `42 books` and the 42 rows in the row format above. Tick _Simulate
outage_ and click **Refetch**: the screen shows `Couldn't load the catalog.` and no rows. Untick
it and click **Refetch**: `42 books`, and the message is gone.
**Notice:** with outage on, is `data` still defined? Check with `console.log`. That tells you
the order your `if`s need.

**2 · Keys are the cache's identity.** _Read:_ Query Keys, Important Defaults.
Add a genre `<select>` (_All genres_ plus the six in `GENRES`). Make `fetchBooks` take the
genre (send no `genre` param for _All_, and build the URL with `URLSearchParams`). Put the genre
in the key.
**Done when:** _Fantasy_ shows `7 books`. Clear the log, then go _Fantasy_ → _History_ →
_Fantasy_: the log shows **exactly one** `GET /api/books?genre=Fantasy`. Write one sentence in a
comment: why no second request?

**3 · Derived data: no state, no effect.** _Read:_ nothing new. This is React: compute during
render.
Add a sort `<select>` (_Title (A–Z)_, _Year (oldest first)_) and an _Available only_ checkbox.
The visible rows are **computed** from `data`: no `useState` holding rows, no `useEffect`, and
`data` is never mutated (`.sort()` sorts in place, so copy first or use `toSorted`).
**Done when:** _Year (oldest first)_ under _All genres_ puts
`Beowulf · Unknown · 975 · Classics · 1 available` first and `C# in Depth` last. _Available
only_ shows `31 books`. Searching `Catalog.tsx` for `useEffect` finds nothing.

**4 · Search in the key, and keep the old rows.** _Read:_ Paginated Queries (the
`placeholderData` part).
Add a search box. Send `q` from `fetchBooks` and put it in the key next to the genre. On its own,
each new term is a new entry with no data, so the list jumps to `Loading…`. Fix that with
`placeholderData: keepPreviousData`, and show `Searching…` next to the box while `isFetching`.
**Done when:** from the full list, type `d`. For its 2.5 s the 42 rows stay and `Searching…`
shows. Then finish `dune`: the list ends on exactly `Dune` and `Dune Messiah`, and `Searching…`
is gone.
**Notice:** `d` answers _after_ `dune`, so why doesn't it overwrite the list? (Answer: keys.)

**5 · Cancellation.** _Read:_ Query Cancellation.
Pass the `signal` from the `queryFn` context into `fetch`.
**Done when:** type `d`, then type `u` within a second: the log shows `GET /api/books?q=d` as
`aborted`.
**Notice:** on a fresh reload the very first `GET /api/books` may also show `aborted`. That's
React StrictMode mounting the component twice in development. Say why that's harmless here.

**6 · Writes: mutation + invalidation.** _Read:_ Mutations, Invalidations from Mutations, Query
Invalidation. This is Exercise B ground.
Write `borrowBook(id)` (`POST /api/books/:id/borrow`). Give each row a **Borrow** button that
reads `Borrowing…` and is disabled while that row's request is in flight. After success,
invalidate so every list is right.
**Done when:** under _Fantasy_, clear the log, then Borrow on _The Hobbit_: the row goes from
`3 available` to `2 available` with no reload. Switch to _All genres_: _The Hobbit_ shows
`2 available` there too. In the log, the list `GET` after the `POST` **starts at or after the
POST ends**. Compare the times.
**Notice:** invalidate `["books", { genre, q }]` (the exact current key) instead, and check
_All genres_ again. That's the miss from exercise 0005.

## When you finish

Open `AFTER-THE-TIMER.md` and paste what it asks for.
