export function validateRegistration({
  name,
  email,
  phone,
  password,
  confirm,
}) {
  const e = {};
  if (!name.trim()) e.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    e.email = "Enter a valid email";
  if (!/^\d{10}$/.test(phone)) e.phone = "Enter exactly 10 digits";
  if (password.length < 6) e.password = "Use at least 6 characters";
  if (!confirm || password !== confirm) e.confirm = "Confirm the same password";
  return e;
}
