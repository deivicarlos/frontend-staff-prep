# Part 2: the requirements grow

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
