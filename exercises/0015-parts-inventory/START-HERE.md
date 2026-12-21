# Exercise 0015: parts inventory (Exercise B)

**60 minutes, no AI, docs allowed** (TanStack Query, React Hook Form, TanStack Virtual, React,
MDN). **Eight requirements. They don't all fit, and that's deliberate.** This is the "here's our
app: it's broken, it's missing a feature, and it's slow" round. What gets graded is what you
finish, what you choose not to finish, whether you say so, and **whether you can say why each
thing was broken.**

```sh
npm install
npm run dev
```

A warehouse's parts inventory: 3000 parts. The list runs on TanStack Query, and editing happens
in a dialog built with React Hook Form. The backend is faked in `src/server.ts`. Its routes,
bodies, status codes and latencies are documented at the top of that file, and the file is
correct. The request log on the right shows every call with its start → end times in seconds,
and for a 4xx it also shows the server's error text. Under its header are two meters: **Input
lag** (last / max) and **Rows in DOM**. Reloading resets everything, including any edits.
**clear** empties the log and resets the meters.

Not yours, and none of it is a bug: `server.ts`, `perf.ts`, `PartRow.tsx` (a row's cost is
fixed, but you may change how many rows render and when), the `RequestLog` in `App.tsx`, and the
`QueryClient` config in `main.tsx`. Already installed: `react-hook-form`,
`@tanstack/react-virtual`.

Each row has this format, plus an **Edit** button:
`Hex bolt M8 zinc · HB-M8-ZN · Aisle 4 · 120 in stock`

## Protocol

1. **Before the clock, restate the setup out loud in two sentences:** what the app is, and which
   files aren't yours. Then paste the eight requirements into the comment block at the top of
   `src/PartsPage.tsx`.
2. **One cheap pass first:** reproduce every symptom you can and write a one-line guess next to
   each. **Then order by cost, cheapest first.** Cleanup (unused imports, formatting) comes after
   the clock: no requirement checks it.
3. Finish each requirement against its done-condition, then **write its cause** (why it was
   broken, the mechanism, not what you changed) before you start the next one.
4. At the buzzer, fill in the table. A requirement you name as skipped scores better than one you
   leave untouched without a word.
5. If you can't turn a requirement into a task in one pass, it's a question to ask, not one to
   skip. Write the question down.

## Requirements

A requirement scores **1 only if its done-condition passes** when it's re-run in a browser.

**1 · Edits don't stick.** The stock team corrects a count, the dialog closes, and the list
still shows the old number.
**Done when:** choose *Aisle 4*, then *All aisles*. Edit `Hex bolt M8 zinc`, with Name
`Hex bolt M8 zinc`, Stock `95`, Aisle `4`, and Save. The dialog closes. Without a reload, the row
under *All aisles* reads `Hex bolt M8 zinc · HB-M8-ZN · Aisle 4 · 95 in stock`. Choose *Aisle 4*,
and the row there reads the same. The log shows `PATCH /api/parts/p41` answered `200`.
(Until 2 is fixed the form opens blank, so type all three fields.)

**2 · The edit form opens blank.** Staff retype every field and get some of them wrong.
**Done when:** Edit `Hex bolt M8 zinc` shows Name `Hex bolt M8 zinc`, Stock `120`, Aisle `4`.
Cancel. Then Edit `Wing nut M6 brass` shows Name `Wing nut M6 brass`, Stock `35`, Aisle `7`.

**3 · Rejected saves vanish.** Units reserved for open orders can't be counted away. The server
refuses, and the user never finds out.
**Done when:** Edit `Hex bolt M8 zinc`, set Stock `5`, and Save. The log shows
`PATCH /api/parts/p41` answered `422`. The dialog stays open and shows
`Couldn't save: 12 units are reserved; stock can't go below 12`, and Stock still reads `5`.

**4 · Double saves.** A user double-clicks Save, and the log fills up with duplicate writes.
**Done when:** Edit `Wing nut M6 brass`, set Stock `30`, and double-click Save. The log shows
exactly **one** new `PATCH /api/parts/p784`, answered `200`. While it's in flight, the button
reads `Saving…` and can't be clicked. The dialog closes when the PATCH answers.

**5 · There's no way to add a part.** *Add part* is a placeholder. Build the form with React
Hook Form (inline or in a dialog, your call), with fields Name, SKU, Stock and Aisle.
**Done when:**
- Submitting it empty shows `Name is required` and `SKU is required`. The log shows no POST.
- Name `Anchor bolt M10 zinc` with SKU `hb m8` shows `SKU looks like HB-M8-ZN`. Still no POST.
- SKU `AB-M10-ZN`, Stock `40`, Aisle `3`, submit: the log shows `POST /api/parts` answered `201`,
  followed by a `GET /api/parts`. The form is empty again. Searching `anchor` shows exactly one
  row: `Anchor bolt M10 zinc · AB-M10-ZN · Aisle 3 · 40 in stock`.

**6 · Duplicate SKUs.** Two parts can't share a SKU. The server answers `409` and says which
field was wrong.
**Done when:** in the add form, enter Name `Hex bolt M8 zinc spare`, SKU `HB-M8-ZN`, Stock `10`,
Aisle `4`, and submit. The log shows the POST answered `409`. `SKU HB-M8-ZN already exists`
appears at the SKU field, and the form keeps everything that was typed.

**7 · The search box sticks.** Every keystroke freezes the box for half a second.
**Done when:** under *All aisles* with the search empty, press **clear**, then type `bolt` at
normal speed. Input lag reads under `100 ms` max, and the count reads `300 parts`.

**8 · 3000 rows in the page.**
**Done when:** under *All aisles* with the search empty, the count reads `3000 parts` and Rows in
DOM reads at most `100`. Scroll the list to the end, and the last row is
`Wood screw M8 zinc · WS-M8-ZN · Aisle 12 · 167 in stock`. Scroll back to the top, and the first
row is `Bearing M10 aluminium · BG-M10-AL · Aisle 7 · 70 in stock`.

**Don't open `AFTER-THE-TIMER.md` until the 60 minutes are up.**
