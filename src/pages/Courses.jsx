import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import Data from "../components/Data";
import Progress from "../components/Progress";
import { useAuth } from "../context/AuthContext";
export default function Courses({ tasks = false }) {
  const type = tasks ? "assignments" : "courses";
  return (
    <Data type={type}>{(items) => <List {...{ items, type, tasks }} />}</Data>
  );
}
function List({ items, type, tasks }) {
  const { user } = useAuth();
  const [query, set] = useState("");
  const search = useDebounce(query, Number(localStorage.delay) || 500);
  const filtered = useMemo(() => {
    console.log("Search executed for", search);
    return items.filter((a) =>
      (a.title + " " + (a.course || ""))
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    );
  }, [search, items]);
  return (
    <>
      {tasks && <Progress />}
      <h1>{tasks ? "Assignments" : "Courses"}</h1>
      <input
        type="search"
        aria-label={"Search " + type}
        placeholder={"Search " + type + "…"}
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p>{filtered.length} results</p>
      <div className={tasks ? "" : "grid"}>
        {filtered.map((a) => (
          <Link
            className="card"
            key={a.id}
            to={"/dashboard/" + type + "/" + a.id}
          >
            <em>{a.course || "Course " + a.id}</em>
            <h2>{a.title} ↗</h2>
            {a.instructor ||
              (user.role === "admin"
                ? "Manage assignment"
                : localStorage.getItem(user.email + ":" + a.id)
                  ? "Submitted"
                  : "View assignment")}
          </Link>
        ))}
      </div>
    </>
  );
}
