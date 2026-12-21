/**
 * BEFORE THE CLOCK: copy the eight requirements here.
 *
 *
 * ---------------------------------------------------------------------------
 * AT THE BUZZER: fill this in before you open AFTER-THE-TIMER.md.
 *
 * | #  | passes? | one-line fix, or what is unmet |
 * | -- | ------- | ------------------------------ |
 * | 1  |    yes  |      wrong url on api                          |
 * | 2  |     yes  |  added q as part of query keys                               |
 * | 3  |   yes    |  sorted cached results                               |
 * | 4  |   yes    |  sorted cached results                              |
 * | 5  |    yes     | added query and genre to the api call and query keys                                |
 * | 6  |    no     |.  add debounce to search input                                |
 * | 7  |    yes   | added abort signal to api call                               |
 * | 8  |     no    |                                |
 */

// ## Requirements

// A requirement scores **1 only if its done-condition passes** when you re-run it.

// **1 · The catalog never loads.** The front desk says the page has been stuck on *Loading…*
// all morning. The catalog has 42 books.
// **Done when:** under *All genres*, the count reads `42 books`, the first row is
// `A Wizard of Earthsea · Ursula K. Le Guin · 1968 · Fantasy · 2 available`, and the log shows
// `GET /api/books` answered `200`.

// **2 · Some searches go strange.** A patron searching for programming books says `C++` finds
// nothing, and `C#` finds half the library.
// **Done when:** searching `C++` shows exactly one row,
// `The C++ Programming Language · Bjarne Stroustrup · 2013 · Computing · 1 available`, and
// searching `C#` shows exactly one row, `C# in Depth · Jon Skeet · 2019 · Computing · 2 available`.
// The log shows both terms sent as the patron typed them, not cut short. (A two-character term
// takes 2.5 s to answer.)

// **3 · Sorting does nothing.** Choosing a sort order leaves the list as it was.
// **Done when:** under *All genres*, with *Available only* unticked and the search box empty,
// choosing *Year (oldest first)* changes the first row straight away, with no other click.
// Choosing *Title (A–Z)* puts `A Wizard of Earthsea` back on top.

// **4 · "Oldest first" isn't.** A librarian sorted by year and found the oldest book in the
// collection at the bottom.
// **Done when:** under *All genres*, *Year (oldest first)* shows these first three rows:
// ```
// Beowulf · Unknown · 975 · Classics · 1 available
// Don Quixote · Miguel de Cervantes · 1605 · Classics · 1 available
// Pride and Prejudice · Jane Austen · 1813 · Classics · 2 available
// ```
// and the last row is `C# in Depth · Jon Skeet · 2019 · Computing · 2 available`.

// **5 · Search ignores the genre.** A patron searching inside one genre gets books from all of
// them, and changing the genre mid-search changes nothing.
// **Done when:** type `the`, then choose *Fantasy*: `5 books`. Choose *History*: exactly two rows,
// `The Guns of August` and `The Silk Roads`. Clear the search box: `5 books`, all History.

// **6 · One name, seven requests.** The search service team says typing an author's name sends
// a request per letter.
// **Done when:** clear the log, then type `tolkien` at normal speed. The log shows exactly one
// search request, `GET /api/books?q=tolkien`, and the list shows 3 rows.

// **7 · The list switches to the wrong books.** A patron types `d`, pauses, then finishes the
// word. The right books appear, and a moment later the list swaps to other books.
// **Done when:** with the search empty, type `d`, wait about one second, then type `une`. The
// list ends on exactly two rows, `Dune` and `Dune Messiah`, and once they appear it doesn't change
// again, even after the log shows nothing *in flight*.

// **8 · No sign that a search is running.** A slow search looks the same as a search that found
// nothing.
// **Done when:** with the full list on screen, type `d`. For the 2.5 s the request takes, the
// previous rows stay on screen (no *Loading…*, no empty list) and the text `Searching…` sits next
// to the search box. When the results arrive, `Searching…` is gone.

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBooks, GENRES, type Book, type GenreFilter } from "./api";

type SortKey = "title" | "year";

const byKey = (key: SortKey) => (a: Book, b: Book) =>
  String(a[key]).localeCompare(String(b[key]));

export function BookCatalog() {
  const [genre, setGenre] = useState<GenreFilter>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("title");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const { data, isPending } = useQuery({
    queryKey: ["books", { genre, q }],
    queryFn: ({ signal }) => fetchBooks({ genre, q }, signal),
  });

  // Search was added before the team moved to TanStack Query.
  const [searchResults, setSearchResults] = useState<Book[] | null>(null);
  // useEffect(() => {
  //   if (q === "") {
  //     setSearchResults(null);
  //     return;
  //   }
  //   fetchBooks({ genre, q }).then(setSearchResults);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [q]);

  // The rows on screen.
  const [rows, setRows] = useState<Book[]>([]);
  // useEffect(() => {
  //   const source = searchResults ?? data ?? [];
  //   const filtered = onlyAvailable
  //     ? source.filter((b) => b.available > 0)
  //     : source;
  //   setRows(filtered.sort(byKey(sort)));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [data, searchResults, onlyAvailable]);

  const filteredResults = useMemo(() => {
    let res: Book[] = data || [];
    if (onlyAvailable) {
      res = data?.filter((book) => book.available > 0) as Book[];
    }

    if (sort === "title") {
      return res.sort((a, b) => a.title.localeCompare(b.title));
    }

    return res.sort((a, b) => a.year - b.year);
  }, [data, sort, onlyAvailable]);

  const Results = () => (
    <>
      <p className="count">{filteredResults?.length} books</p>
      {filteredResults?.length === 0 && (
        <p className="muted">No books match.</p>
      )}
      <ul className="books">
        {filteredResults?.map((b) => (
          <li key={b.id} className={b.available === 0 ? "out" : undefined}>
            <strong>{b.title}</strong> · {b.author} · {b.year} · {b.genre} ·{" "}
            {b.available} available
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <section>
      <div className="controls">
        <input
          type="search"
          aria-label="Search"
          placeholder="Search title or author"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          aria-label="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value as GenreFilter)}
        >
          <option value="all">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
        >
          <option value="title">Title (A–Z)</option>
          <option value="year">Year (oldest first)</option>
        </select>
        <label>
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
          />{" "}
          Available only
        </label>
      </div>

      {isPending && <p>{`Loading…`}</p>}
      <Results />
    </section>
  );
}
