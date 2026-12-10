// The drills grow this one component, 1 through 6. Spec in START-HERE.md.
// Row format: Dune · Frank Herbert · 1965 · Sci-fi · 2 available

import { useQuery } from "@tanstack/react-query";
import { fetchBooks, GENRES, type Book, type GenreFilter } from "./api";
import { useMemo, useState } from "react";

// **3 · Derived data: no state, no effect.** _Read:_ nothing new. This is React: compute during
// render.
// Add a sort `<select>` (_Title (A–Z)_, _Year (oldest first)_) and an _Available only_ checkbox.
// The visible rows are **computed** from `data`: no `useState` holding rows, no `useEffect`, and
// `data` is never mutated (`.sort()` sorts in place, so copy first or use `toSorted`).
// **Done when:** _Year (oldest first)_ under _All genres_ puts
// `Beowulf · Unknown · 975 · Classics · 1 available` first and `C# in Depth` last. _Available
// only_ shows `31 books`. Searching `Catalog.tsx` for `useEffect` finds nothing.

type GenreSelectProps = {
  selectedGenre: GenreFilter;
  onChange: (genre: GenreFilter) => void;
};

export function GenreSelect({ selectedGenre, onChange }: GenreSelectProps) {
  return (
    <select
      onChange={(e) => onChange(e.target.value as GenreFilter)}
      value={selectedGenre}
    >
      <option value="all">All</option>
      {GENRES.map((value, index) => (
        <option key={index} value={value}>
          {value}
        </option>
      ))}
    </select>
  );
}

type SortOptions = "title" | "year";

type SortListProps = {
  sortBy: SortOptions;
  available: boolean;
  onChange: (option: SortOptions) => void;
  onToggle: (flag: boolean) => void;
};

export function SortList({
  sortBy,
  onChange,
  available,
  onToggle,
}: SortListProps) {
  return (
    <div>
      <select
        onChange={(e) => onChange(e.target.value as SortOptions)}
        value={sortBy}
      >
        <option value="title">{`Title (A–Z)`}</option>
        <option value="year">{`Year (oldest first)`}</option>
      </select>

      <label htmlFor="available">Show available</label>
      <input
        id="available"
        type="checkbox"
        checked={available}
        onChange={() => onToggle(!available)}
      />
    </div>
  );
}

export function Catalog() {
  const [genre, setGenre] = useState<GenreFilter>("all");
  const [sortBy, setSortBy] = useState<SortOptions>("title");
  const [available, setAvailable] = useState(false);

  /* Stale time is set to 60 seconds, any genre request coming inside those 60 seconds wont trigger a refetch if the data is there */
  const { data, isPending, refetch, isError } = useQuery({
    queryKey: ["books", genre],
    queryFn: () => fetchBooks(genre),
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
          <li
            key={id}
          >{`${title} · ${author} · ${year} · ${genre} · ${available} available`}</li>
        ))}
      </ul>
    </div>
  );
}
