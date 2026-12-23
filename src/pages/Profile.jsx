import { useAuth } from "../context/AuthContext";
export default function Profile() {
  const { user } = useAuth();
  return (
    <section>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <em>{user.role}</em>
    </section>
  );
}
