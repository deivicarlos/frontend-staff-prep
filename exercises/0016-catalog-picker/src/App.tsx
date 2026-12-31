/*
 * CLARIFYING QUESTIONS (write them before you open PART-1-ANSWERS.md):
 *
 *
 * At the buzzer:
 * | part | passes? | what's unmet |
 * | ---- | ------- | ------------ |
 * | 1    |         |              |
 * | 2    |         |              |
 * | 3    |         |              |
 */
import { owners, tables } from "./data";

export default function App() {
  return (
    <main>
      <h1>Data catalog</h1>
      <p className="muted">
        {tables.length} tables and {owners.length} owners loaded. Nothing is built yet.
      </p>
    </main>
  );
}
