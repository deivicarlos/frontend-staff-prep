/*
 * Paste the eight requirements here before the clock starts.
 *
 * At the buzzer, fill in every row. "cause" is WHY it was broken (the mechanism), not what you
 * changed. Write it before you move to the next requirement.
 *
 * | #  | passes? | cause (why it was broken) | fix, or what is unmet |
 * | -- | ------- | ------------------------- | --------------------- |
 * | 1  |         |                           |                       |
 * | 2  |         |                           |                       |
 * | 3  |         |                           |                       |
 * | 4  |         |                           |                       |
 * | 5  |         |                           |                       |
 * | 6  |         |                           |                       |
 * | 7  |         |                           |                       |
 * | 8  |         |                           |                       |
 */
import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AISLES, fetchParts, type AisleFilter, type Part } from "./api";
import { PartRow } from "./PartRow";
import { EditPartDialog } from "./EditPartDialog";

export function PartsPage() {
  const [aisle, setAisle] = useState<AisleFilter>("all");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Part | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["parts", { aisle }],
    queryFn: ({ signal }) => fetchParts(aisle, signal),
  });

  const parts = data ?? [];
  const needle = q.trim().toLowerCase();
  const visible = needle
    ? parts.filter(
        (p) => p.name.toLowerCase().includes(needle) || p.sku.toLowerCase().includes(needle),
      )
    : parts;

  function openEditor(part: Part) {
    setEditing(part);
    dialogRef.current?.showModal();
  }

  return (
    <section>
      <div className="controls">
        <input
          type="search"
          aria-label="Search"
          placeholder="Search name or SKU"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          aria-label="Filter by aisle"
          value={String(aisle)}
          onChange={(e) => setAisle(e.target.value === "all" ? "all" : Number(e.target.value))}
        >
          <option value="all">All aisles</option>
          {AISLES.map((a) => (
            <option key={a} value={a}>
              Aisle {a}
            </option>
          ))}
        </select>
        <button type="button" disabled title="Not built yet">
          Add part
        </button>
      </div>

      {isPending && <p className="muted">Loading…</p>}
      {isError && <p className="error">Couldn't load parts: {error.message}</p>}
      {data && (
        <>
          <p className="count">{visible.length} parts</p>
          <ul className="parts">
            {visible.map((p) => (
              <PartRow key={p.id} part={p} onEdit={openEditor} />
            ))}
          </ul>
        </>
      )}

      <EditPartDialog ref={dialogRef} part={editing} />
    </section>
  );
}
