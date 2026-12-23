import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth(),
    go = useNavigate();
  return (
    <header>
      <Link className="logo" to="/">
        <b>✳</b> StudentHub
      </Link>
      <Link to="/about">About</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <button
            onClick={() => {
              logout();
              go("/login");
            }}
          >
            Log out
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Log in</Link>
          <Link className="btn" to="/register">
            Register
          </Link>
        </>
      )}
    </header>
  );
}
