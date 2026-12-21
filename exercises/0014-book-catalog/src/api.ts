import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };
export type GenreFilter = "all" | Genre;

export async function fetchBooks(
  { genre, q }: { genre: GenreFilter; q?: string },
  signal?: AbortSignal,
): Promise<Book[]> {
  const params = new URLSearchParams();
  // let url = `/api/books?genre=${genre}`;

  if (genre !== "all") {
    params.set("genre", genre);
  }

  if (q) {
    params.set("q", q);
  }

  const query = params.toString();
  const url = query ? `/api/books?${query}` : `/api/books?`;

  const res = await fetch(url, { signal });

  if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);

  return (await res.json()).items as Book[];
}
