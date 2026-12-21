# After the timer: exercise 0015

Tell me you're done. I re-run all eight done-conditions in a browser and score them (binary). For
each requirement you also get **named / silent** (does your buzzer table say what's unmet?) and
**cause right / wrong** (is the "cause" column the mechanism?).

## Paste back

Your buzzer table, including the cause column. Then answer one question without looking at the
code: **for requirement 1, why did the Aisle 4 list show the new stock when you switched to it?**

## What each one was

**1 · Edits don't stick: three bugs in a chain, each one hiding the next.**
1. **Form values are strings.** `register("stock")` on `<input type="number">` yields `"95"`.
   `PartInput` says `number`, but a type annotation checks nothing at runtime. The server answers
   `400 stock must be an integer, got "95"`; the log showed that text. Fix: `valueAsNumber: true`
   (or `setValueAs`). Fix stock and the same 400 comes back for **aisle** (the `<select>`).
2. **The failure looked like success.** `updatePart` never checks `res.ok`, so the 400 *resolves*
   and TanStack runs `onSuccess`. A `mutationFn` (like a `queryFn`) has to **throw** for TanStack
   to see an error. (That's also 3's first cause.)
3. **The invalidation matched nothing.** `invalidateQueries({ queryKey: ["parts"], exact: true })`
   matches only an entry whose key is exactly `["parts"]`. The list keys are
   `["parts", { aisle }]`. Without `exact`, it's a **prefix** match: every `["parts", …]` entry
   goes stale. The active one (*All aisles*, it has an observer) refetches now. The inactive
   *Aisle 4* entry has no observer, so it refetches when you select it and a component subscribes
   again. That's why the done-condition visits Aisle 4 first: `setQueryData` on the current key
   alone leaves Aisle 4 showing 120.

**2 · Blank form: `defaultValues` is read once.** `useForm` takes `defaultValues` on the first
render only. The dialog is always mounted, and on its first render `part` was `null`. Changing
the prop later does nothing. Fixes: `reset(values)` in an effect keyed on `part`, the `values`
option, or remounting the form with a `key`. If you use `key`, check where it goes: a
remounted `<dialog>` is a *new* element that `showModal()` was never called on.

**3 · Rejected saves: no throw, and the dialog closed too early.**
- `updatePart` has to throw on `!res.ok`, carrying the server's `error` text.
- `close()` ran right after `mutate()`, before any answer arrived. Closing belongs in
  `onSuccess` (or `mutate(values, { onSuccess: close })`).
- Render `mutation.error.message` while `mutation.isError`.

**4 · Double saves: no in-flight guard.** `disabled={mutation.isPending}` plus the `Saving…`
label, and the close moved into `onSuccess` (same as 3). Edge case: RHF's `handleSubmit` is
async, and TanStack notifies observers on a `setTimeout(0)`, so two clicks in the *same*
millisecond can both get through. A human double-click (~100 ms apart) can't. To be safe against
both, use `mutateAsync` with `formState.isSubmitting`.

**5 · Add part: built from scratch.** `register` rules (`required`, `pattern` with messages),
`formState.errors` rendered per field, `valueAsNumber` again, and a `createPart` that throws on
`!res.ok`. A `useMutation` whose `onSuccess` invalidates `["parts"]` by prefix, then `reset()`
clears the form. The `GET` in the log after the `POST` is the invalidation working.

**6 · Duplicate SKU: a server error mapped onto a field.** The 409 body has `field: "sku"`.
`createPart` has to throw an error that **keeps** that field, and the mutation's `onError` calls
`setError("sku", { message })`. Not calling `reset()` on error keeps the typed values.

**7 · Search sticks: 3000 rows re-render on every keystroke.** Each row costs ~0.1 ms, which
StrictMode doubles in dev. The fix is `useDeferredValue(q)`, filtering in a `useMemo` over the
**deferred** term, and rendering the list through a **`memo`** component with a **stable**
`onEdit` (`useCallback`). The urgent render then skips the list, and React renders the list at
low priority and can interrupt that render.
**Placement:** `useDeferredValue` without `memo` makes it worse. Measured on this app: 1084 ms
max, against 543 ms on the scaffold. The urgent render still renders every row, and then the
deferred render does it again. Virtualizing (8) also passes 7.

**8 · Virtualization.** `useVirtualizer` with a scroll container of fixed height. Render only the
visible items (`getVirtualItems()`) and keep the total height with padding or absolute
positioning. About 20 rows end up in the DOM.

## Checklist (each row stands alone)

- [ ] Requirement 1 (edits stick): did the **log's error text** (400, "got \"95\"") lead the diagnosis?
- [ ] Requirement 1 (edits stick): `exact: true` removed, and he can say why the Aisle 4 entry refetched (observer on select).
- [ ] Requirements 1 and 3 (mutations): does the fetch wrapper **throw** on `!res.ok`?
- [ ] Requirements 3 and 4 (dialog close): is the close in `onSuccess`, not right after `mutate`?
- [ ] Requirement 2 (form values): `reset`/`values`/`key`, and does the dialog still open?
- [ ] Requirement 6 (409): does the thrown error carry `field`, and does `setError` use it?
- [ ] Requirement 7 (lag): is `useDeferredValue` paired with a `memo` list and a stable `onEdit`?
- [ ] Buzzer table (all eight rows): is every unmet requirement **named**, and is every cause a mechanism?
- [ ] Protocol step 2 (cost order): did he do the cheap ones (2, 4) before the expensive ones (5, 8)?
- [ ] Protocol step 1 (setup restated out loud before the clock): done or skipped?
