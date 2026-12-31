# Part 1: answers and requirements

- Search is one box. It matches part of the table name or the owner's name, ignoring case.
- Show every match. No paging, no sorting: keep the order of the data.
- Picking is a checkbox per row. Picks survive a new search, even when the row is hidden.
- The same table name exists in several databases. Those are different tables.

**1a · Find tables.** Each row reads `fct_orders_daily · finance · Eli Costa`, and a count sits
above the list.
**Done when:** the empty search shows `1200 tables`, `fct_orders` shows `10 tables`, and `silva`
shows `80 tables`.

**1b · Pick across searches.** A line reads `2 selected`.
**Done when:** search `fct_orders`, and tick `fct_orders_daily · finance · Eli Costa` and
`fct_orders_monthly · support · Dara Silva`. It reads `2 selected`, and `fct_orders_daily · growth`
is not ticked. Search `silva`: still `2 selected`, and the Dara Silva row is ticked. Clear the
search: `2 selected`, and both rows are ticked.

Both pass? Open `PART-2.md`.
