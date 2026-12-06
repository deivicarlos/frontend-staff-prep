// The drills grow this one component, 1 through 6. Spec in START-HERE.md.
// Row format: Dune · Frank Herbert · 1965 · Sci-fi · 2 available

import { useQuery } from "@tanstack/react-query";
import { fetchBooks, GENRES, type GenreFilter } from "./api";
import { useState } from "react";

// **2 · Keys are the cache's identity.** _Read:_ Query Keys, Important Defaults.
// Add a genre `<select>` (_All genres_ plus the six in `GENRES`). Make `fetchBooks` take the
// genre (send no `genre` param for _All_, and build the URL with `URLSearchParams`). Put the genre
// in the key.
// **Done when:** _Fantasy_ shows `7 books`. Clear the log, then go _Fantasy_ → _History_ →
// _Fantasy_: the log shows **exactly one** `GET /api/books?genre=Fantasy`. Write one sentence in a
// comment: why no second request?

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

export function Catalog() {
  const [genre, setGenre] = useState<GenreFilter>("all");

  /* Stale time is set to 60 seconds, any genre request coming inside those 60 seconds wont trigger a refetch if the data is there */
  const { data, isPending, refetch, isError } = useQuery({
    queryKey: ["books", genre],
    queryFn: () => fetchBooks(genre),
  });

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
      <p>{data.length} books</p>
      <ul>
        {data.map(({ id, title, author, year, genre, available }) => (
          <li
            key={id}
          >{`${title} · ${author} · ${year} · ${genre} · ${available} available`}</li>
        ))}
      </ul>
    </div>
  );
}
