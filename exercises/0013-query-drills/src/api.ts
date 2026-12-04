import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };
export type GenreFilter = "all" | Genre;

// Drill 1: GET /api/books. Grows in drills 2, 4 and 5. Contract at the top of server.ts.
export async function fetchBooks(): Promise<Book[]> {
  throw new Error("not written yet");
}

// Drill 6: POST /api/books/:id/borrow.
export async function borrowBook(id: string): Promise<Book> {
  throw new Error(`not written yet: ${id}`);
}
