import { Link } from "react-router-dom";
export default function TeacherDashboard() {
  return (
    <section>
      <h1>Teacher dashboard</h1>
      <p>Review course outlines and practice topics for your classes.</p>
      <Link to="/dashboard/courses">Course outlines →</Link>
    </section>
  );
}
