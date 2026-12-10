// The drills grow this one component, 1 through 6. Spec in START-HERE.md.
// Row format: Dune · Frank Herbert · 1965 · Sci-fi · 2 available

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchBooks, GENRES, type Book, type GenreFilter } from "./api";
import { useMemo, useState } from "react";

// **4 · Search in the key, and keep the old rows.** _Read:_ Paginated Queries (the
// `placeholderData` part).
// Add a search box. Send `q` from `fetchBooks` and put it in the key next to the genre. On its own,
// each new term is a new entry with no data, so the list jumps to `Loading…`. Fix that with
// `placeholderData: keepPreviousData`, and show `Searching…` next to the box while `isFetching`.
// **Done when:** from the full list, type `d`. For its 2.5 s the 42 rows stay and `Searching…`
// shows. Then finish `dune`: the list ends on exactly `Dune` and `Dune Messiah`, and `Searching…`
// is gone.
// **Notice:** `d` answers _after_ `dune`, so why doesn't it overwrite the list? (Answer: keys.)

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

type SearchInputProps = {
  query: string;
  isFetching: boolean;
  onChange: (q: string) => void;
};
export function SearchInput({ query, isFetching, onChange }: SearchInputProps) {
  return (
    <div>
      <input
        placeholder="Search books"
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
      {isFetching && <span>Searching...</span>}
    </div>
  );
}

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
    queryFn: () => fetchBooks(query, genre),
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
          <li
            key={id}
          >{`${title} · ${author} · ${year} · ${genre} · ${available} available`}</li>
        ))}
      </ul>
    </div>
  );
}
