# After the timer: exercise 0016

Tell me you're done. I re-run the six done-conditions in a browser (binary) and read the diff.

## Paste back

1. **1b:** the selected line after you clear the search.
2. **2b:** the summary, and the first `fct_orders` row.
3. **3b:** the summary after each of the three undos.
4. How far you were at 7, 14 and 20 minutes, as well as you remember.

Then answer without looking at the code: **which structure did you use for the selection, for the
owner lookup and for the tags, and what would each have cost as an array?**

## What each part was probing

**1a · Owner lookup.** `owners.find(...)` inside the filter is tables × owners: up to 288,000
checks per keystroke. `new Map(owners.map((o) => [o.id, o.name]))`, built once at module level,
makes each lookup O(1). This is the "array where a map fits" miss.

**1b · Selection.** A `Set` of table **ids**. Names repeat across databases, so a name as identity
ticks five rows at once. Copy before changing (`new Set(prev)`): mutating the same Set and passing it
back to the setter gives React the same reference, so it can skip the re-render.
Search and selection are separate state. The visible rows and the counts are **derived**, not stored.

**2a · Union.** `new Set([...prev, ...visible.map((t) => t.id)])`. A Set handles the overlap, so 89
rather than 90. `array.includes` in that loop is O(n²).

**2b · Tags.** `Map<tableId, Set<tag>>` or `Record<tableId, string[]>`, kept apart from `tables`.
Normalise the tag once, on input. Count in one pass over the tags, not one pass per tag.

**3a and 3b · History.** If every change produced a new value, undo is an array of previous tag
states: push the old one, pop to go back. If a change mutated a nested Set, the history entry changed
too, and undo appears to do nothing. That's the trap: a new outer Map with the same inner Sets isn't
enough if you then mutate an inner Set. One update function (or a reducer) that both add and remove
pass through means undo is written once. Old states share their unchanged parts, so the memory cost
is what changed plus the outer copy, not a full deep copy.

## Checklist (each row stands alone)

- [ ] Clarifying questions (part 1): were they written before `PART-1-ANSWERS.md` was opened?
- [ ] Owner lookup (1a): a Map built once, or a scan per row?
- [ ] Selection (1b): a Set of ids, copied before each change?
- [ ] Counts and visible rows (1a, 2b): derived during render, not kept in state or an effect?
- [ ] Tags (2b): normalised in one place, no duplicates by construction?
- [ ] Undo history (3b): are earlier states never mutated?
- [ ] Moving from part to part: extended, or rewritten?
- [ ] Data structures (every part): was the reason said out loud before typing?
- [ ] Buzzer table: is every unmet requirement named?

## Follow-up questions an interviewer would ask

- Applying `pii` to tables that all have it already: should that be an undo step? What does yours do?
- Two stewards tag the same table at once, and there's now a server. What does undo mean?
- The catalog grows to 200,000 tables. What breaks first?
