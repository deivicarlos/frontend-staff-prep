// The catalog. Not yours to change: treat both arrays as API responses that already arrived.
// Owners come from a separate service, so a table only carries its owner's id.

export type Owner = { id: string; name: string };
export type CatalogTable = { id: string; name: string; database: string; ownerId: string };

const FIRST = ["Ana", "Bo", "Chen", "Dara", "Eli", "Femi", "Gita", "Hugo", "Ines", "Jon", "Kai", "Lena", "Milo", "Nora", "Omar", "Priya"];
const LAST = ["Silva", "Tran", "Okafor", "Novak", "Haddad", "Larsen", "Mehta", "Rossi", "Dubois", "Kim", "Fraser", "Costa", "Weber", "Singh", "Moreau"];

export const owners: Owner[] = LAST.flatMap((last, l) =>
  FIRST.map((first, f) => ({ id: `u${l * FIRST.length + f + 1}`, name: `${first} ${last}` })),
);

const LAYERS = ["raw", "stg", "dim", "fct"];
const ENTITIES = [
  "accounts", "campaigns", "carts", "clicks", "contracts", "coupons", "customers", "devices",
  "events", "invoices", "leads", "locations", "orders", "partners", "payments", "plans",
  "products", "quotes", "refunds", "regions", "returns", "reviews", "sessions", "shipments",
  "stores", "suppliers", "tickets", "trials", "users", "vendors",
];
const GRAINS = ["daily", "monthly"];
const DATABASES = ["finance", "growth", "marketing", "ops", "support"];

export const tables: CatalogTable[] = LAYERS.flatMap((layer) =>
  ENTITIES.flatMap((entity) =>
    GRAINS.flatMap((grain) =>
      DATABASES.map((database) => ({ name: `${layer}_${entity}_${grain}`, database })),
    ),
  ),
).map((t, i) => ({ id: `t${i + 1}`, ...t, ownerId: `u${((i * 7) % owners.length) + 1}` }));
