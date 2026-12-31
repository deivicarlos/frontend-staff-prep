/*
 * CLARIFYING QUESTIONS (write them before you open PART-1-ANSWERS.md):
 * Do you want hot search as you type and start seeing results or do you want to set up the filters and then press search?
 * What do you mean before picking? what is picking action will be?
 * Do you mean you will be adding picked items to a list? after each search, again, will you do with the picked items?
 *
 *
 * At the buzzer:
 * | part | passes? | what's unmet |
 * | ---- | ------- | ------------ |
 * | 1    |         |              |
 * | 2    |         |              |
 * | 3    |         |              |
 */
import { useMemo, useState } from "react";
import { owners, tables } from "./data";

/**
 * 
 *  # Part 2: the requirements grow

> "Great. Stewards pick tables so they can tag them, things like `pii` or `core`. A table can have
> several tags. And ticking eighty boxes one by one isn't going to work for them."

- `PII`, ` pii ` and `pii` are the same tag, shown as `pii`.
- After tagging, nothing is selected.
- Tags on a row are in alphabetical order.

**2a · Select everything that matches.** A `Select all matching` button adds every table in the
current search to what's already picked.
**Done when:** after a reload, search `silva` and press it: `80 selected`. Search `fct_orders` and
press it: `89 selected` (one table is in both).

**2b · Tag the selection.** A text box, an `Apply tag` button, and a summary with one line per tag:
`pii · 89`.
**Done when:** carry on from 2a. Type `pii` and apply: the summary reads `pii · 89`, and it reads
`0 selected`. Search `fct_orders`, select all matching, type `PII` and apply: still `pii · 89`.
Select all matching again, type `core` and apply: the summary also reads `core · 10`, and the first
row reads `fct_orders_daily · finance · Eli Costa · core, pii`.

Both pass? Open `PART-3.md`.

 */

const ownerNameById = new Map(owners.map((owner) => [owner.id, owner.name]));

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedTables, setSelectedTables] = useState<Set<string>>(new Set());
  const [tag, setTag] = useState("");

  /* [tableId, Set<tags>] */
  const [tableTags, setTableTags] = useState<Map<string, Set<string>>>(
    new Map(),
  );

  const flatTableList = useMemo(() => {
    return tables.map((item) => {
      return {
        ...item,
        ownerName: ownerNameById.get(item.ownerId) ?? "unknown",
        tags: [...(tableTags.get(item.id) || [])]
          .sort((a, b) => a.localeCompare(b))
          .join(", "),
      };
    });
  }, [tableTags]);

  const results = useMemo(() => {
    const query = search.toLowerCase();

    return flatTableList.filter(
      (table) =>
        table.name.toLowerCase().includes(query) ||
        table.ownerName.toLowerCase().includes(query),
    );
  }, [flatTableList, search]);

  const tagCount = useMemo(() => {
    const next = new Map<string, number>();

    /* [tableId, Set<tags>] */
    [...tableTags].map(([_, tags]) => {
      tags.forEach((tag) => {
        next.set(tag, (next.get(tag) || 0) + 1);
      });
    });

    return next;
  }, [tableTags]);

  function handleOnTick(id: string) {
    setSelectedTables((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
        return next;
      }

      next.add(id);
      return next;
    });
  }

  function handleApplyTag() {
    if (!tag.trim().length) return;

    setTableTags((prev) => {
      const next = new Map(prev);

      selectedTables.forEach((table) => {
        const current = new Set(next.get(table));

        current.add(tag.trim().toLowerCase());
        next.set(table, current);
      });

      return next;
    });

    setSelectedTables(new Set());
    setTag("");
  }

  function selectAllMatching() {
    setSelectedTables((prev) => {
      const next = new Set(prev);

      results.forEach((item) => next.add(item.id));

      return next;
    });
  }

  return (
    <main>
      <h1>Data catalog</h1>
      <div>
        <input
          type="text"
          placeholder="Search for tables"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={selectAllMatching}>Select all matching</button>
      </div>
      <div>
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />
        <button onClick={handleApplyTag} disabled={!tag.length}>
          Apply tag
        </button>
        <div>
          {[...tagCount].map(([id, count]) => (
            <div key={id}>{`${id} · ${count}`}</div>
          ))}
        </div>
      </div>
      <p>{results.length} tables</p>
      <div>
        {`${selectedTables.size} selected `}
        <button onClick={() => setSelectedTables(new Set())}>Clear</button>
      </div>
      <div>
        {results.map(({ id, name, database, ownerName, tags }) => (
          <div key={id}>
            <input
              type="checkbox"
              checked={selectedTables.has(id)}
              onChange={() => handleOnTick(id)}
            />
            {`${name} · ${database} · ${ownerName}${tags && ` · ${tags}`}`}
          </div>
        ))}
      </div>
      <p className="muted">
        {tables.length} tables and {owners.length} owners loaded. Nothing is
        built yet.
      </p>
    </main>
  );
}
