import { useState, useEffect } from "react";
export default function Data({ type, children }) {
  const [items, set] = useState(null),
    [error, fail] = useState(false),
    [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/" + type + ".json", {
          signal: controller.signal,
        });
        if (!response.ok) throw Error("HTTP " + response.status);
        const records = await response.json();
        const saved = type === "assignments" && localStorage.getItem(type);
        set(saved ? JSON.parse(saved) : records);
      } catch (e) {
        if (!controller.signal.aborted) {
          console.error(e);
          fail(true);
        }
      }
    }
    load();
    return () => controller.abort();
  }, [type, attempt]);
  if (error)
    return (
      <section>
        Could not load {type}.{" "}
        <button
          onClick={() => {
            fail(false);
            retry(attempt + 1);
          }}
        >
          Retry
        </button>
      </section>
    );
  if (!items) return <p>Loading {type}…</p>;
  return children(items);
}
