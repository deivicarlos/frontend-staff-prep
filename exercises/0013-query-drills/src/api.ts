import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };

export type GenreFilter = "all" | Genre;

// Drill 1: GET /api/books. Grows in drills 2, 4 and 5. Contract at the top of server.ts.
export async function fetchBooks(
  query: string,
  genre: GenreFilter,
  signal?: AbortSignal,
): Promise<Book[]> {
  const urlParams = new URLSearchParams();

  if (genre !== "all") {
    urlParams.set("genre", genre);
  }

  if (query.length) {
    urlParams.set("q", query);
  }

  const queryStrings = urlParams.toString();
  const url = queryStrings ? `/api/books?${queryStrings}` : "/api/books";

  const response = await fetch(url, { signal });

  if (!response.ok)
    throw new Error(`GET /api/books failed: ${response.status}`);

  return (await response.json()).items as Book[];
}

// Drill 6: POST /api/books/:id/borrow.
export async function borrowBook(id: string): Promise<Book> {
  const URL = `/api/books/${id}/borrow`;

  const response = await fetch(URL, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(`POST ${URL} failed: ${response.status}`);
  }

  return response.json();
}
