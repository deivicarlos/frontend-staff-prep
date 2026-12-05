import { GENRES, type Book, type Genre } from "./server";

export { GENRES };
export type { Book, Genre };
export type GenreFilter = "all" | Genre;

// **1 · First query.** _Read:_ Queries, Query Functions.
// Write `fetchBooks()` in `api.ts` (`GET /api/books`, throw when the response isn't ok, return the
// `items` array), then show the list with `useQuery({ queryKey: ["books"], ... })`. Add a
// **Refetch** button that calls `refetch()`.
// **Done when:** the page shows `Loading…`, then `42 books` and the 42 rows. Tick _Simulate
// outage_ and click **Refetch**: the screen shows `Couldn't load the catalog.` and no rows. Untick
// it and click **Refetch**: `42 books`, and the message is gone.
// **Notice:** with outage on, is `data` still defined? Check with `console.log`. That tells you
// the order your `if`s need.

// Drill 1: GET /api/books. Grows in drills 2, 4 and 5. Contract at the top of server.ts.
export async function fetchBooks(): Promise<Book[]> {
  const response = await fetch("/api/books");

  if (!response.ok)
    throw new Error(`GET /api/books failed: ${response.status}`);

  return (await response.json()).items as Book[];
}

// Drill 6: POST /api/books/:id/borrow.
export async function borrowBook(id: string): Promise<Book> {
  throw new Error(`not written yet: ${id}`);
}
