import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };
export type GenreFilter = "all" | Genre;

// Drill 1: GET /api/books. Grows in drills 2, 4 and 5. Contract at the top of server.ts.
export async function fetchBooks(genre: GenreFilter): Promise<Book[]> {
  const urlParams = new URLSearchParams();

  if (genre !== "all") {
    urlParams.set("genre", genre);
  }

  const queryStrings = urlParams.toString();
  const response = await fetch(
    queryStrings ? `/api/books?${queryStrings}` : "/api/books",
  );

  if (!response.ok)
    throw new Error(`GET /api/books failed: ${response.status}`);

  return (await response.json()).items as Book[];
}

// Drill 6: POST /api/books/:id/borrow.
export async function borrowBook(id: string): Promise<Book> {
  throw new Error(`not written yet: ${id}`);
}
