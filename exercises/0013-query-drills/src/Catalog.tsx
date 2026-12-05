// The drills grow this one component, 1 through 6. Spec in START-HERE.md.
// Row format: Dune · Frank Herbert · 1965 · Sci-fi · 2 available

import { useQuery } from "@tanstack/react-query";
import { fetchBooks } from "./api";

export function Catalog() {
  const { data, isPending, refetch, isError } = useQuery({
    queryKey: ["books"],
    queryFn: fetchBooks,
  });

  if (isPending) {
    return <p>Loading…</p>;
  }

  if (isError) {
    return (
      <div>
        <button onClick={() => refetch()}>Refetch</button>
        <p>Couldn't load the catalog.</p>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => refetch()}>Refetch</button>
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
