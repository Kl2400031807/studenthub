import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, DEMO_USERS } from "../context/AuthContext";
import { validateRegistration } from "../utils/validation";
export default function Login({ signup = false }) {
  const [form, set] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, warn] = useState({});
  const auth = useAuth(),
    go = useNavigate();
  function submit(e) {
    e.preventDefault();
    const problems = signup ? validateRegistration(form) : {};
    if (Object.keys(problems).length) return warn(problems);
    try {
      signup ? auth.register(form) : auth.login(form.email, form.password);
      go("/dashboard");
    } catch (error) {
      warn({ general: error.message });
    }
  }
  return (
    <form className="box" onSubmit={submit} noValidate>
      <h1>{signup ? "Create account" : "Welcome back"}</h1>
      {!signup && (
        <>
          <p>Fill in a demo account</p>
          <div className="row">
            {DEMO_USERS.map((a) => (
              <button
                type="button"
                className="light"
                key={a.role}
                onClick={() => {
                  set(a);
                  warn({});
                }}
              >
                {a.role}
              </button>
            ))}
          </div>
        </>
      )}
      {(signup ? Object.keys(form) : ["email", "password"]).map((k) => (
        <label key={k}>
          {{
            confirm: "Confirm password",
            phone: "Phone (10 digits)",
            name: "Full name",
          }[k] || k}
          <input
            name={k}
            type={
              ["password", "confirm"].includes(k)
                ? "password"
                : k === "email"
                  ? "email"
                  : "text"
            }
            value={form[k]}
            onChange={(e) => set({ ...form, [k]: e.target.value })}
          />
          <small role="alert">{errors[k]}</small>
        </label>
      ))}
      <small role="alert">{errors.general}</small>
      <button>{signup ? "Register" : "Log in"}</button>
      <p>
        {signup
          ? "Use practice details only. New logins last until reload. "
          : ""}
        <Link to={signup ? "/login" : "/register"}>
          {signup ? "Log in" : "Create account"}
        </Link>
      </p>
    </form>
  );
}
