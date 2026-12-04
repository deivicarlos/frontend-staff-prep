import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };
export type GenreFilter = "all" | Genre;

export async function fetchBooks(
  { genre, q }: { genre: GenreFilter; q?: string },
  signal?: AbortSignal,
): Promise<Book[]> {
  let url = `/api/books?genre=${genre}`;
  if (q) url += `&q=${q}`;

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);
  return res.json();
}
