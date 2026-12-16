// The drills grow this one component, 1 through 6. Spec in START-HERE.md.
// Row format: Dune · Frank Herbert · 1965 · Sci-fi · 2 available

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchBooks, type Book, type GenreFilter } from "../api";
import { useMemo, useState } from "react";
import { SearchInput } from "./SearchInput";
import { SortList, type SortOptions } from "./SortList";
import { GenreSelect } from "./GenreSelect";
import { BorrowBtn } from "./BorrowBtn";

// **6 · Writes: mutation + invalidation.** _Read:_ Mutations, Invalidations from Mutations, Query
// Invalidation. This is Exercise B ground.
// Write `borrowBook(id)` (`POST /api/books/:id/borrow`). Give each row a **Borrow** button that
// reads `Borrowing…` and is disabled while that row's request is in flight. After success,
// invalidate so every list is right.
// **Done when:** under _Fantasy_, clear the log, then Borrow on _The Hobbit_: the row goes from
// `3 available` to `2 available` with no reload. Switch to _All genres_: _The Hobbit_ shows
// `2 available` there too. In the log, the list `GET` after the `POST` **starts at or after the
// POST ends**. Compare the times.
// **Notice:** invalidate `["books", { genre, q }]` (the exact current key) instead, and check
// _All genres_ again. That's the miss from exercise 0005.

export function Catalog() {
  const [genre, setGenre] = useState<GenreFilter>("all");
  const [sortBy, setSortBy] = useState<SortOptions>("title");
  const [available, setAvailable] = useState(false);
  const [query, setQuery] = useState("");

  /**
   * Each query key is a different cache entry. Only the entry that matches the current query value will be displayed
   */
  const { data, isPending, refetch, isError, isFetching } = useQuery({
    queryKey: ["books", genre, query],
    queryFn: ({ signal }) => fetchBooks(query, genre, signal),
    placeholderData: keepPreviousData,
  });

  const filteredData = useMemo((): Book[] => {
    let results: Book[] = data || [];

    if (available) {
      results = results.filter((book) => book.available);
    }

    return [...results].sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      return a.year - b.year;
    });
  }, [data, sortBy, available]);

  if (isPending) {
    return <p>Loading…</p>;
  }

  if (isError) {
    return (
      <div>
        <button onClick={() => refetch()}>Refetch</button>
        <GenreSelect onChange={setGenre} selectedGenre={genre} />
        <p>Couldn't load the catalog.</p>
      </div>
    );
  }

  return (
    <div>
      <SearchInput query={query} onChange={setQuery} isFetching={isFetching} />
      <button onClick={() => refetch()}>Refetch</button>
      <GenreSelect onChange={setGenre} selectedGenre={genre} />
      <SortList
        sortBy={sortBy}
        onChange={setSortBy}
        available={available}
        onToggle={setAvailable}
      />
      <p>{filteredData.length} books</p>
      <ul>
        {filteredData.map(({ id, title, author, year, genre, available }) => (
          <li key={id} style={{ display: "flex", marginBottom: "10px" }}>
            <BorrowBtn id={id} style={{ marginRight: "10px" }} />
            <span
              style={{
                justifyContent: "space-between",
                alignContent: "center",
              }}
            >
              {`${title} · ${author} · ${year} · ${genre} · ${available} available`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
