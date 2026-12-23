import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Data from "../components/Data";
import { useAuth } from "../context/AuthContext";
const list = "/dashboard/assignments";
export default function AssignmentDetails() {
  const { assignmentId } = useParams();
  return (
    <>
      <Link to={list}>← Assignments</Link>
      <Data type="assignments">
        {(items) => {
          const task = items.find((a) => a.id === assignmentId);
          return task ? (
            <Editor key={assignmentId} {...{ items, task }} />
          ) : (
            <h2>Assignment not found.</h2>
          );
        }}
      </Data>
    </>
  );
}
function Editor({ items, task }) {
  const { user } = useAuth(),
    go = useNavigate();
  const admin = user.role === "admin";
  const key = user.email + ":" + task.id;
  const [title, rename] = useState(task.title);
  const [body, set] = useState(
    admin ? task.prompt : localStorage.getItem(key) || "",
  );
  const [message, notify] = useState("");
  function save(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim())
      return notify("Fill in all fields before saving.");
    try {
      if (admin)
        localStorage.setItem(
          "assignments",
          JSON.stringify(
            items.map((a) =>
              a.id === task.id
                ? { ...a, title: title.trim(), prompt: body.trim() }
                : a,
            ),
          ),
        );
      else localStorage.setItem(key, body.trim());
      notify(admin ? "Changes saved." : "Assignment submitted.");
    } catch {
      notify("Could not save. Check browser storage.");
    }
  }
  function remove() {
    if (!confirm("Delete this assignment from the list?")) return;
    localStorage.setItem(
      "assignments",
      JSON.stringify(items.filter((a) => a.id !== task.id)),
    );
    go(list, { replace: true });
  }
  return (
    <form onSubmit={save}>
      <em>{task.course}</em>
      {admin ? (
        <label>
          Title
          <input
            value={title}
            onChange={(e) => {
              rename(e.target.value);
              notify("");
            }}
          />
        </label>
      ) : (
        <>
          <h1>{title}</h1>
          <p>{task.prompt}</p>
        </>
      )}
      <label>
        {admin ? "Instructions" : "Your solution"}
        <textarea
          rows="7"
          value={body}
          onChange={(e) => {
            set(e.target.value);
            notify("");
          }}
        />
      </label>
      <div className="row">
        <button>{admin ? "Save changes" : "Submit assignment"}</button>
        {admin && (
          <button type="button" className="light" onClick={remove}>
            Delete assignment
          </button>
        )}
      </div>
      <p role="status">{message}</p>
    </form>
  );
}
