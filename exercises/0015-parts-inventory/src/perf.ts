// ---------------------------------------------------------------------------
// The meters under the log. Not yours: nothing in this file is a bug.
//
// Input lag: for every keystroke in a text field, the time from the key event to the next frame
// the browser could paint. Over ~100 ms, people feel the box "stick".
// Rows in DOM: how many <li> elements are in the parts list right now.
// Both reset when you press "clear" on the log.
// ---------------------------------------------------------------------------

let last = 0;
let max = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

document.addEventListener(
  "input",
  (e) => {
    const t = e.timeStamp;
    requestAnimationFrame(() =>
      setTimeout(() => {
        last = Math.round(performance.now() - t);
        max = Math.max(max, last);
        emit();
      }),
    );
  },
  true,
);

export const lag = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get: () => `${last}/${max}`,
  reset() {
    last = 0;
    max = 0;
    emit();
  },
};

export const countRows = () => document.querySelectorAll(".parts li").length;
