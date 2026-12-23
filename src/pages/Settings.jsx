import ErrorBoundary from "../components/ErrorBoundary";
import BrokenComponent from "../components/BrokenComponent";
import { useState } from "react";
export default function Settings() {
  const [broken, set] = useState(false);
  return (
    <section>
      <h1>Settings</h1>
      <label>
        Search delay{" "}
        <select
          defaultValue={localStorage.delay || 500}
          onChange={(e) => (localStorage.delay = e.target.value)}
        >
          {[100, 500, 1000].map((n) => (
            <option key={n} value={n}>
              {n} ms
            </option>
          ))}
        </select>
      </label>
      <h2>Workshop exercise</h2>
      <button onClick={() => set(!broken)}>
        {broken ? "Reset example" : "Test render error"}
      </button>
      <ErrorBoundary key={String(broken)}>
        {broken && <BrokenComponent />}
      </ErrorBoundary>
    </section>
  );
}
