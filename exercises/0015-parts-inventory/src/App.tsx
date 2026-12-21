import { useEffect, useState, useSyncExternalStore } from "react";
import { PartsPage } from "./PartsPage";
import { log } from "./server";
import { countRows, lag } from "./perf";

export default function App() {
  return (
    <main>
      <h1>Parts inventory</h1>
      <div className="layout">
        <PartsPage />
        <RequestLog />
      </div>
    </main>
  );
}

// ---- not yours ------------------------------------------------------------

function RequestLog() {
  const entries = useSyncExternalStore(log.subscribe, log.get);
  const [lastLag, maxLag] = useSyncExternalStore(lag.subscribe, lag.get).split("/");
  const [rows, setRows] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRows(countRows()), 250);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="log">
      <header>
        <h2>Requests</h2>
        <button
          type="button"
          onClick={() => {
            log.clear();
            lag.reset();
          }}
        >
          clear
        </button>
      </header>
      <p className="meters">
        Input lag: <code>{lastLag} ms</code> last, <code>{maxLag} ms</code> max · Rows in DOM:{" "}
        <code>{rows}</code>
      </p>
      {entries.length === 0 && <p className="muted">none yet</p>}
      <ol>
        {entries.map((e) => (
          <li key={e.n} className={`result-${String(e.result).replace(" ", "-")}`}>
            <code>#{e.n}</code>
            <code className="req">
              {e.method} {e.path}
              {e.note && <span className="note"> {e.note}</span>}
            </code>
            <span className="result">{e.result}</span>
            <span className="time">
              {e.startedAt.toFixed(2)}s{e.endedAt !== undefined && ` → ${e.endedAt.toFixed(2)}s`}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
