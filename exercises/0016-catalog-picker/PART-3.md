# Part 3: one more change

> "Stewards make mistakes. Somebody tagged eighty tables `pii` by accident last week and had to fix
> them by hand. They need to take a tag off a table, and they need a way back when they get it
> wrong, more than one step."

- Undo covers both adding and removing tags. Search and selection aren't undone.
- Tagging eighty tables at once is one step.
- No redo.

**3a · Take a tag off.** Each tag on a row gets its own `×` button.
**Done when:** after a reload, search `silva`, select all matching and apply `pii`. Search
`fct_orders`, select all matching and apply `core`. On `fct_orders_monthly · support · Dara Silva`,
press the `×` for `pii`: the row keeps only `core`, and the summary reads `pii · 79` and `core · 10`.

**3b · Undo.** An `Undo` button, disabled when there's nothing to undo.
**Done when:** carry on from 3a. Undo: `pii · 80` and `core · 10`, and the Dara Silva row has both
tags. Undo: only `pii · 80`. Undo: the summary is empty and `Undo` is disabled.
