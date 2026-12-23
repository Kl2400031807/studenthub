import { createContext, useContext, useState } from "react";
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export const DEMO_USERS = ["student", "admin", "teacher"].map((role, i) => ({
  role,
  name: ["Alex", "Admin", "Ms. Patel"][i],
  email: role + "@example.com",
  password: i ? role + "123" : "123456",
}));
const key = "studenthub_user";
const accounts = [...DEMO_USERS];
export function AuthProvider({ children }) {
  const [user, set] = useState(() =>
    JSON.parse(localStorage.getItem(key) || "null"),
  );
  function login(email, password) {
    const match = accounts.find(
      (a) => a.email === email.trim().toLowerCase() && a.password === password,
    );
    if (!match) throw Error("Invalid credentials");
    const { name, role } = match;
    const profile = { name, role, email: match.email };
    localStorage.setItem(key, JSON.stringify(profile));
    set(profile);
  }
  function register(form) {
    const email = form.email.trim().toLowerCase();
    if (accounts.some((a) => a.email === email))
      throw Error("Email already registered");
    accounts.push({
      name: form.name.trim(),
      email,
      password: form.password,
      role: "student",
    });
    login(email, form.password);
  }
  function logout() {
    localStorage.removeItem(key);
    set(null);
  }
  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
