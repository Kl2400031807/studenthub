import { Link } from "react-router-dom";
export default function Notifications() {
  return (
    <section>
      <h1>Notifications</h1>
      <p>
        Course materials are available. Open a course to see its practice
        topics.
      </p>
      <Link to="/dashboard/courses">Browse courses →</Link>
    </section>
  );
}
