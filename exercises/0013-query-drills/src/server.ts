// ---------------------------------------------------------------------------
// The backend. Not yours: nothing in this file is a bug.
//
// It replaces window.fetch for /api/* and logs every request to the panel on the page, so
// every done-condition in the brief is something you can look at.
//
//   GET /api/books                 -> 200 { items: Book[], total: number }     400ms
//   GET /api/books?genre=Fantasy   -> same shape, only that genre.
//                                     An unknown genre answers 400 { error }.
//   GET /api/books?q=dune          -> same shape, title or author contains q (case-insensitive).
//                                     Short terms scan the whole index: a q of 1-2 characters
//                                     takes 2500ms, longer terms 300ms.
//   genre and q combine.
//   POST /api/books/:id/borrow      -> 200 Book (available - 1)                   600ms
//                                     No copies left answers 409 { error }.
//   Anything else -> 404 { error }
//
// While "Simulate outage" is on, every GET answers 500 { error }.
// All endpoints honour an AbortSignal.
// ---------------------------------------------------------------------------

export const GENRES = ["Classics", "Computing", "Fantasy", "Fiction", "History", "Sci-fi"] as const;
export type Genre = (typeof GENRES)[number];

export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: Genre;
  available: number;
};

const books: Book[] = (
  [
    ["Dune", "Frank Herbert", 1965, "Sci-fi", 2],
    ["Dune Messiah", "Frank Herbert", 1969, "Sci-fi", 0],
    ["Neuromancer", "William Gibson", 1984, "Sci-fi", 1],
    ["The Left Hand of Darkness", "Ursula K. Le Guin", 1969, "Sci-fi", 3],
    ["Foundation", "Isaac Asimov", 1951, "Sci-fi", 0],
    ["Hyperion", "Dan Simmons", 1989, "Sci-fi", 2],
    ["The Martian", "Andy Weir", 2011, "Sci-fi", 4],
    ["Snow Crash", "Neal Stephenson", 1992, "Sci-fi", 1],
    ["The Hobbit", "J.R.R. Tolkien", 1937, "Fantasy", 3],
    ["The Lord of the Rings", "J.R.R. Tolkien", 1954, "Fantasy", 0],
    ["The Silmarillion", "J.R.R. Tolkien", 1977, "Fantasy", 1],
    ["A Wizard of Earthsea", "Ursula K. Le Guin", 1968, "Fantasy", 2],
    ["The Name of the Wind", "Patrick Rothfuss", 2007, "Fantasy", 0],
    ["Mistborn", "Brandon Sanderson", 2006, "Fantasy", 2],
    ["The Way of Kings", "Brandon Sanderson", 2010, "Fantasy", 1],
    ["Beowulf", "Unknown", 975, "Classics", 1],
    ["Pride and Prejudice", "Jane Austen", 1813, "Classics", 2],
    ["Moby-Dick", "Herman Melville", 1851, "Classics", 0],
    ["Crime and Punishment", "Fyodor Dostoevsky", 1866, "Classics", 1],
    ["Don Quixote", "Miguel de Cervantes", 1605, "Classics", 1],
    ["Jane Eyre", "Charlotte Brontë", 1847, "Classics", 3],
    ["Frankenstein", "Mary Shelley", 1818, "Classics", 0],
    ["Middlemarch", "George Eliot", 1871, "Classics", 1],
    ["The Road", "Cormac McCarthy", 2006, "Fiction", 2],
    ["Beloved", "Toni Morrison", 1987, "Fiction", 0],
    ["The Remains of the Day", "Kazuo Ishiguro", 1989, "Fiction", 1],
    ["One Hundred Years of Solitude", "Gabriel García Márquez", 1967, "Fiction", 2],
    ["Never Let Me Go", "Kazuo Ishiguro", 2005, "Fiction", 1],
    ["The Kite Runner", "Khaled Hosseini", 2003, "Fiction", 3],
    ["Life of Pi", "Yann Martel", 2001, "Fiction", 0],
    ["The C++ Programming Language", "Bjarne Stroustrup", 2013, "Computing", 1],
    ["C# in Depth", "Jon Skeet", 2019, "Computing", 2],
    ["Clean Code", "Robert C. Martin", 2008, "Computing", 0],
    ["The Pragmatic Programmer", "Andrew Hunt & David Thomas", 1999, "Computing", 2],
    ["Designing Data-Intensive Applications", "Martin Kleppmann", 2017, "Computing", 1],
    ["JavaScript: The Good Parts", "Douglas Crockford", 2008, "Computing", 3],
    ["Structure and Interpretation of Computer Programs", "Harold Abelson & Gerald Jay Sussman", 1985, "Computing", 0],
    ["SPQR", "Mary Beard", 2015, "History", 2],
    ["The Guns of August", "Barbara W. Tuchman", 1962, "History", 1],
    ["Guns, Germs, and Steel", "Jared Diamond", 1997, "History", 0],
    ["The Silk Roads", "Peter Frankopan", 2015, "History", 2],
    ["Team of Rivals", "Doris Kearns Goodwin", 2005, "History", 1],
  ] as const
).map(([title, author, year, genre, available], i) => ({
  id: `b${i + 1}`,
  title,
  author,
  year,
  genre,
  available,
}));

// ---- the log --------------------------------------------------------------

export type LogEntry = {
  n: number;
  method: string;
  path: string;
  startedAt: number;
  endedAt?: number;
  result: "in flight" | "aborted" | number;
};

let entries: LogEntry[] = [];
let n = 0;
let t0 = performance.now();
let outage = false;
const listeners = new Set<() => void>();

function emit() {
  entries = [...entries];
  listeners.forEach((l) => l());
}

export const log = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get: () => entries,
  clear() {
    entries = [];
    n = 0;
    t0 = performance.now();
    emit();
  },
};

export const outageSwitch = {
  get: () => outage,
  set(on: boolean) {
    outage = on;
    emit();
  },
};

const now = () => Math.round(performance.now() - t0) / 1000;

// ---- the routes -----------------------------------------------------------

type Answer = { status: number; body: unknown; delay: number };

function route(method: string, url: URL): Answer {
  const borrow = url.pathname.match(/^\/api\/books\/([^/]+)\/borrow$/);
  if (method === "POST" && borrow) {
    const book = books.find((b) => b.id === borrow[1]);
    if (!book) return { status: 404, body: { error: "no such book" }, delay: 150 };
    if (book.available === 0) return { status: 409, body: { error: "no copies left" }, delay: 600 };
    // Applied when the response is sent, not when the request arrives.
    return { status: 200, body: { borrow: book.id }, delay: 600 };
  }
  if (method !== "GET" || url.pathname !== "/api/books") {
    return { status: 404, body: { error: "Not found" }, delay: 150 };
  }
  if (outage) return { status: 500, body: { error: "upstream timeout" }, delay: 300 };

  const genre = url.searchParams.get("genre");
  const q = url.searchParams.get("q");
  if (genre !== null && !(GENRES as readonly string[]).includes(genre)) {
    return { status: 400, body: { error: `unknown genre: ${genre}` }, delay: 150 };
  }
  let items = genre ? books.filter((b) => b.genre === genre) : books;
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter(
      (b) => b.title.toLowerCase().includes(needle) || b.author.toLowerCase().includes(needle),
    );
  }
  const delay = q ? (q.length <= 2 ? 2500 : 300) : 400;
  return { status: 200, body: { items: structuredClone(items), total: items.length }, delay };
}

function apply(answer: Answer): unknown {
  const b = answer.body as { borrow?: string };
  if (answer.status !== 200 || !b.borrow) return answer.body;
  const book = books.find((x) => x.id === b.borrow)!;
  book.available -= 1;
  return structuredClone(book);
}

const realFetch = window.fetch.bind(window);

window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const url = new URL(typeof input === "string" ? input : input.toString(), location.origin);
  if (!url.pathname.startsWith("/api/")) return realFetch(input, init);

  const method = (init?.method ?? "GET").toUpperCase();
    const entry: LogEntry = {
    n: ++n,
    method,
    path: url.pathname + url.search,
    startedAt: now(),
    result: "in flight",
  };
  entries.push(entry);
  emit();

  const answer = route(method, url);
  const signal = init?.signal;

  return new Promise<Response>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      entry.result = "aborted";
      entry.endedAt = now();
      emit();
      reject(new DOMException("The operation was aborted.", "AbortError"));
    };
    if (signal?.aborted) return abort();

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      const payload = apply(answer);
      entry.result = answer.status;
      entry.endedAt = now();
      emit();
      resolve(
        new Response(JSON.stringify(payload), {
          status: answer.status,
          headers: { "Content-Type": "application/json" },
        }),
      );
    }, answer.delay);

    signal?.addEventListener("abort", abort, { once: true });
  });
};
