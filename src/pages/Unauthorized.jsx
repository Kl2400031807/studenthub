import { Link } from "react-router-dom";
export default function Unauthorized() {
  return (
    <section>
      <h1>Unauthorized</h1>
      <p>Your role does not have access to this page.</p>
      <Link to="/dashboard">Return to dashboard</Link>
    </section>
  );
}
