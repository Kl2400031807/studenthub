import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function DashboardLayout() {
  const { user } = useAuth();
  return (
    <div className="layout">
      <nav>
        <strong>{user.name}</strong>
        <p>{user.role}</p>
        {["", "courses", "assignments", "profile", "notifications", "settings"]
          .filter((k) => k !== "assignments" || user.role !== "teacher")
          .map((k) => (
            <NavLink end={!k} key={k} to={"/dashboard/" + k}>
              {k || "Overview"}
            </NavLink>
          ))}
        {user.role !== "student" && (
          <NavLink to={"/" + user.role}>{user.role} panel</NavLink>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
