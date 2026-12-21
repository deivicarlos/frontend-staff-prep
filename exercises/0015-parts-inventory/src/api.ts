import { AISLES, type Part } from "./server";

export { AISLES };
export type { Part };
export type AisleFilter = "all" | number;
export type PartInput = { name: string; stock: number; aisle: number };

export async function fetchParts(aisle: AisleFilter, signal?: AbortSignal): Promise<Part[]> {
  const params = new URLSearchParams();
  if (aisle !== "all") params.set("aisle", String(aisle));
  const res = await fetch(`/api/parts?${params}`, { signal });
  if (!res.ok) throw new Error(`GET /api/parts failed: ${res.status}`);
  return (await res.json()).items;
}

export async function updatePart(id: string, values: PartInput): Promise<Part> {
  const res = await fetch(`/api/parts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  return (await res.json()).item;
}
