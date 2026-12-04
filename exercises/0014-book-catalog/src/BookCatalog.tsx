/**
 * BEFORE THE CLOCK: copy the eight requirements here.
 *
 *
 * ---------------------------------------------------------------------------
 * AT THE BUZZER: fill this in before you open AFTER-THE-TIMER.md.
 *
 * | #  | passes? | one-line fix, or what is unmet |
 * | -- | ------- | ------------------------------ |
 * | 1  |         |                                |
 * | 2  |         |                                |
 * | 3  |         |                                |
 * | 4  |         |                                |
 * | 5  |         |                                |
 * | 6  |         |                                |
 * | 7  |         |                                |
 * | 8  |         |                                |
 */
import { useEffect, useState } from "react";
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

  const { data, isLoading } = useQuery({
    queryKey: ["books", genre],
    queryFn: () => fetchBooks({ genre }),
  });

  // Search was added before the team moved to TanStack Query.
  const [searchResults, setSearchResults] = useState<Book[] | null>(null);
  useEffect(() => {
    if (q === "") {
      setSearchResults(null);
      return;
    }
    fetchBooks({ genre, q }).then(setSearchResults);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  // The rows on screen.
  const [rows, setRows] = useState<Book[]>([]);
  useEffect(() => {
    const source = searchResults ?? data ?? [];
    const filtered = onlyAvailable ? source.filter((b) => b.available > 0) : source;
    setRows(filtered.sort(byKey(sort)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, searchResults, onlyAvailable]);

  if (isLoading || !data) return <p className="muted">Loading…</p>;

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

      <p className="count">{rows.length} books</p>
      {rows.length === 0 && <p className="muted">No books match.</p>}
      <ul className="books">
        {rows.map((b) => (
          <li key={b.id} className={b.available === 0 ? "out" : undefined}>
            <strong>{b.title}</strong> · {b.author} · {b.year} · {b.genre} · {b.available} available
          </li>
        ))}
      </ul>
    </section>
  );
}
