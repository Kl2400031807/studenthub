import { Link } from "react-router-dom";
export default function AdminDashboard() {
  return (
    <section>
      <h1>Admin dashboard</h1>
      <p>
        Select an assignment to edit its title or instructions, or delete it.
      </p>
      <Link to="/dashboard/assignments">Manage assignments →</Link>
    </section>
  );
}
