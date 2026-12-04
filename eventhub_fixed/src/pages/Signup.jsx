import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Signup({ onSignup }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();
    if (!form.name.trim() || !email || form.password.length < 6) {
      setError("Enter your name and email. Password must be at least 6 characters.");
      return;
    }
    try {
      const existing = await api.get("/users", { params: { email } });
      if (existing.data.length) { setError("An account with this email already exists."); return; }
      const response = await api.post("/users", { ...form, email });
      onSignup({ id: response.data.id, name: response.data.name, email });
    } catch {
      setError("Could not create account. Check that JSON Server is running.");
    }
  }

  return (
    <section className="auth-panel">
      <p className="eyebrow">JOIN EVENTHUB</p><h1>Create your account</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={change} minLength="6" required /></label>
        <button className="button full">Sign up</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </section>
  );
}