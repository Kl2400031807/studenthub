import { useAuth } from "../context/AuthContext";
import Progress from "../components/Progress";
import Courses from "./Courses";
export default function Dashboard() {
  const { user } = useAuth();
  return (
    <>
      <Progress />
      <section>
        <em>Dashboard</em>
        <h1>Hello, {user.name}!</h1>
        <p>Choose a course to explore its practice topics.</p>
      </section>
      <Courses />
    </>
  );
}
