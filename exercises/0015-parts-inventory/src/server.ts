// ---------------------------------------------------------------------------
// The backend. Not yours: nothing in this file is a bug.
//
// It replaces window.fetch for /api/* and logs every request to the panel on the page. For a
// 4xx answer the log also shows the error text, so you don't have to guess the body.
//
//   GET   /api/parts               -> 200 { items: Part[], total }   sorted by name, 400ms
//   GET   /api/parts?aisle=4       -> same shape, only that aisle (1-12). Bad aisle -> 400.
//   PATCH /api/parts/:id           body { name, stock, aisle }                         600ms
//                                  -> 200 { item: Part }
//                                  -> 400 { error }   a field is missing or the wrong type
//                                                     (stock and aisle must be JSON integers)
//                                  -> 422 { error }   stock below the units already reserved
//                                                     for open orders (a business rule that
//                                                     only the server knows)
//   POST  /api/parts               body { name, sku, stock, aisle }                    600ms
//                                  -> 201 { item: Part }
//                                  -> 400 { error }   same type rules as PATCH
//                                  -> 409 { error, field: "sku" }   SKU already exists
//   Anything else -> 404 { error }
//
// The store lives in memory: reloading the page resets it. All endpoints honour an AbortSignal.
// ---------------------------------------------------------------------------

export type Part = {
  id: string;
  name: string;
  sku: string;
  aisle: number;
  stock: number;
};

export const AISLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const TYPES = [
  ["Hex bolt", "HB"],
  ["Carriage bolt", "CB"],
  ["Machine screw", "MS"],
  ["Wood screw", "WS"],
  ["Hex nut", "HN"],
  ["Wing nut", "WN"],
  ["Lock nut", "LN"],
  ["Flat washer", "FW"],
  ["Spring washer", "SW"],
  ["Rivet", "RV"],
  ["Threaded rod", "TR"],
  ["Hinge", "HG"],
  ["Corner bracket", "BR"],
  ["Shelf pin", "SP"],
  ["Cable tie", "CT"],
  ["Grommet", "GR"],
  ["O-ring", "OR"],
  ["Bearing", "BG"],
  ["Pulley", "PL"],
  ["Spring", "SG"],
] as const;
const SIZES = ["M3", "M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "M27", "M30"];
const FINISHES = [
  ["zinc", "ZN"],
  ["steel", "ST"],
  ["stainless", "SS"],
  ["brass", "BS"],
  ["black", "BK"],
  ["galvanized", "GV"],
  ["nylon", "NY"],
  ["chrome", "CR"],
  ["bronze", "BZ"],
  ["aluminium", "AL"],
] as const;

type Stored = Part & { reserved: number };

let i = 0;
const store: Stored[] = [];
for (const [type, tc] of TYPES)
  for (const size of SIZES)
    for (const [finish, fc] of FINISHES) {
      i++;
      store.push({
        id: `p${i}`,
        name: `${type} ${size} ${finish}`,
        sku: `${tc}-${size}-${fc}`,
        aisle: (i % 12) + 1,
        stock: (i * 37) % 250,
        reserved: (i * 7) % 15,
      });
    }

function pin(sku: string, values: Partial<Stored>) {
  Object.assign(store.find((p) => p.sku === sku)!, values);
}
pin("HB-M8-ZN", { aisle: 4, stock: 120, reserved: 12 });
pin("WN-M6-BS", { aisle: 7, stock: 35, reserved: 0 });

const byName = (a: Part, b: Part) => a.name.localeCompare(b.name);
const pub = ({ reserved: _r, ...p }: Stored): Part => structuredClone(p);

// ---- the log --------------------------------------------------------------

export type LogEntry = {
  n: number;
  method: string;
  path: string;
  startedAt: number;
  endedAt?: number;
  result: "in flight" | "aborted" | number;
  note?: string;
};

let entries: LogEntry[] = [];
let n = 0;
let t0 = performance.now();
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

const now = () => Math.round(performance.now() - t0) / 1000;

// ---- the routes -----------------------------------------------------------

type Answer = { status: number; body: unknown; delay: number };
const fail = (status: number, error: string, extra: object = {}, delay = 600): Answer => ({
  status,
  body: { error, ...extra },
  delay,
});

function checkTypes(body: Record<string, unknown>): string | null {
  if (typeof body.name !== "string" || body.name.trim() === "") return "name must be a non-empty string";
  if (typeof body.stock !== "number" || !Number.isInteger(body.stock))
    return `stock must be an integer, got ${JSON.stringify(body.stock)}`;
  if (typeof body.aisle !== "number" || !AISLES.includes(body.aisle as never))
    return `aisle must be an integer 1-12, got ${JSON.stringify(body.aisle)}`;
  if (body.stock < 0) return "stock can't be negative";
  return null;
}

function parse(raw: unknown): Record<string, unknown> | null {
  try {
    const v = JSON.parse(String(raw));
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}

function route(method: string, url: URL, rawBody: unknown): Answer {
  if (url.pathname === "/api/parts" && method === "GET") {
    const a = url.searchParams.get("aisle");
    if (a !== null && !AISLES.includes(Number(a) as never)) return fail(400, `unknown aisle: ${a}`, {}, 150);
    const items = (a ? store.filter((p) => p.aisle === Number(a)) : store).map(pub).sort(byName);
    return { status: 200, body: { items, total: items.length }, delay: 400 };
  }

  if (url.pathname === "/api/parts" && method === "POST") {
    const body = parse(rawBody);
    if (!body) return fail(400, "body must be JSON");
    if (typeof body.sku !== "string" || !/^[A-Z]{2}-[A-Z0-9-]+$/.test(body.sku))
      return fail(400, `sku must look like HB-M8-ZN, got ${JSON.stringify(body.sku)}`);
    const bad = checkTypes(body);
    if (bad) return fail(400, bad);
    if (store.some((p) => p.sku === body.sku))
      return fail(409, `SKU ${body.sku} already exists`, { field: "sku" });
    const part: Stored = {
      id: `p${++i}`,
      name: (body.name as string).trim(),
      sku: body.sku,
      stock: body.stock as number,
      aisle: body.aisle as number,
      reserved: 0,
    };
    store.push(part);
    return { status: 201, body: { item: pub(part) }, delay: 600 };
  }

  const m = url.pathname.match(/^\/api\/parts\/([^/]+)$/);
  if (m && method === "PATCH") {
    const part = store.find((p) => p.id === m[1]);
    if (!part) return fail(404, `no part ${m[1]}`, {}, 150);
    const body = parse(rawBody);
    if (!body) return fail(400, "body must be JSON");
    const bad = checkTypes(body);
    if (bad) return fail(400, bad);
    if ((body.stock as number) < part.reserved)
      return fail(422, `${part.reserved} units are reserved; stock can't go below ${part.reserved}`);
    part.name = (body.name as string).trim();
    part.stock = body.stock as number;
    part.aisle = body.aisle as number;
    return { status: 200, body: { item: pub(part) }, delay: 600 };
  }

  return fail(404, "Not found", {}, 150);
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

    // The answer is decided when the delay ends, like a real server committing the write.
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      const answer = route(method, url, init?.body);
      entry.result = answer.status;
      entry.endedAt = now();
      if (answer.status >= 400) entry.note = (answer.body as { error: string }).error;
      emit();
      resolve(
        new Response(JSON.stringify(answer.body), {
          status: answer.status,
          headers: { "Content-Type": "application/json" },
        }),
      );
    }, route(method, url, null).delay);

    signal?.addEventListener("abort", abort, { once: true });
  });
};
