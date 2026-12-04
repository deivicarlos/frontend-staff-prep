# Exercise 0014: library catalog (Exercise A)

**60 minutes, no AI, docs allowed** (TanStack Query, MDN, React). **Eight requirements. They
don't all fit, and that's deliberate.** This is the "here's our app, it's broken" round. What
gets graded is what you finish, what you choose not to finish, and whether you say so.

Do `0013` first, the TanStack Query drills.

```sh
npm install
npm run dev
```

A branch library's catalog. The list runs on TanStack Query. Search was added before the team
adopted it. The backend is faked in `src/server.ts`. Its routes, shapes and latencies are
documented at the top of that file, and the file is correct. The request log at the bottom of the
page shows every call with its start → end times in seconds. Reloading the page resets
everything, so reload between checks. **Clear** empties the log.

Not yours, and none of it is a bug: `server.ts`, the `RequestLog` in `App.tsx`, and the
`QueryClient` config in `main.tsx`.

Each row on screen has this format:
`Dune · Frank Herbert · 1965 · Sci-fi · 2 available`

## Protocol

1. **Before the clock, restate the setup out loud in two sentences:** what the app is, and which
   files aren't yours. Then copy the eight requirements into the comment block at the top of
   `src/BookCatalog.tsx`.
2. Finish each requirement against its done-condition before moving on to the next one.
3. Budget the clock. Start with one cheap pass: reproduce every symptom you can and write a
   one-line guess next to it. Then go deep, in the order you choose.
4. At the buzzer, fill in the table in that comment block. A requirement you name as skipped
   scores better than one you leave untouched without a word.
5. If you can't turn a requirement into a task in one pass, it's a question to ask, not one to
   skip. Write the question down.

## Requirements

A requirement scores **1 only if its done-condition passes** when you re-run it.

**1 · The catalog never loads.** The front desk says the page has been stuck on *Loading…*
all morning. The catalog has 42 books.
**Done when:** under *All genres*, the count reads `42 books`, the first row is
`A Wizard of Earthsea · Ursula K. Le Guin · 1968 · Fantasy · 2 available`, and the log shows
`GET /api/books` answered `200`.

**2 · Some searches go strange.** A patron searching for programming books says `C++` finds
nothing, and `C#` finds half the library.
**Done when:** searching `C++` shows exactly one row,
`The C++ Programming Language · Bjarne Stroustrup · 2013 · Computing · 1 available`, and
searching `C#` shows exactly one row, `C# in Depth · Jon Skeet · 2019 · Computing · 2 available`.
The log shows both terms sent as the patron typed them, not cut short. (A two-character term
takes 2.5 s to answer.)

**3 · Sorting does nothing.** Choosing a sort order leaves the list as it was.
**Done when:** under *All genres*, with *Available only* unticked and the search box empty,
choosing *Year (oldest first)* changes the first row straight away, with no other click.
Choosing *Title (A–Z)* puts `A Wizard of Earthsea` back on top.

**4 · "Oldest first" isn't.** A librarian sorted by year and found the oldest book in the
collection at the bottom.
**Done when:** under *All genres*, *Year (oldest first)* shows these first three rows:
```
Beowulf · Unknown · 975 · Classics · 1 available
Don Quixote · Miguel de Cervantes · 1605 · Classics · 1 available
Pride and Prejudice · Jane Austen · 1813 · Classics · 2 available
```
and the last row is `C# in Depth · Jon Skeet · 2019 · Computing · 2 available`.

**5 · Search ignores the genre.** A patron searching inside one genre gets books from all of
them, and changing the genre mid-search changes nothing.
**Done when:** type `the`, then choose *Fantasy*: `5 books`. Choose *History*: exactly two rows,
`The Guns of August` and `The Silk Roads`. Clear the search box: `5 books`, all History.

**6 · One name, seven requests.** The search service team says typing an author's name sends
a request per letter.
**Done when:** clear the log, then type `tolkien` at normal speed. The log shows exactly one
search request, `GET /api/books?q=tolkien`, and the list shows 3 rows.

**7 · The list switches to the wrong books.** A patron types `d`, pauses, then finishes the
word. The right books appear, and a moment later the list swaps to other books.
**Done when:** with the search empty, type `d`, wait about one second, then type `une`. The
list ends on exactly two rows, `Dune` and `Dune Messiah`, and once they appear it doesn't change
again, even after the log shows nothing *in flight*.

**8 · No sign that a search is running.** A slow search looks the same as a search that found
nothing.
**Done when:** with the full list on screen, type `d`. For the 2.5 s the request takes, the
previous rows stay on screen (no *Loading…*, no empty list) and the text `Searching…` sits next
to the search box. When the results arrive, `Searching…` is gone.

**Don't open `AFTER-THE-TIMER.md` until the 60 minutes are up.**
