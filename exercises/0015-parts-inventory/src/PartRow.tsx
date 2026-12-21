import type { Part } from "./api";

// ---------------------------------------------------------------------------
// Not yours: treat this component as fixed.
//
// The real row draws a stock-history sparkline, which costs about 0.1 ms per row to compute.
// The busy loop stands in for that work. You may change how many rows render and when,
// but not this component.
// ---------------------------------------------------------------------------

export function PartRow({ part, onEdit }: { part: Part; onEdit: (part: Part) => void }) {
  const until = performance.now() + 0.1;
  while (performance.now() < until) {
    // sparkline
  }

  return (
    <li>
      <span>
        {part.name} · {part.sku} · Aisle {part.aisle} · {part.stock} in stock
      </span>
      <button type="button" onClick={() => onEdit(part)}>
        Edit
      </button>
    </li>
  );
}
