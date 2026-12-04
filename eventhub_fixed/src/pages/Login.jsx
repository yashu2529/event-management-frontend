import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const response = await api.get("/users", {
        params: { email: email.trim().toLowerCase(), password }
      });
      if (!response.data.length) { setError("Email or password is incorrect."); return; }
      const user = response.data[0];
      onLogin({ id: user.id, name: user.name, email: user.email });
    } catch {
      setError("Could not log in. Check that JSON Server is running.");
    }
  }

  return (
    <section className="auth-panel">
      <p className="eyebrow">WELCOME BACK</p><h1>Log in</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button className="button full">Login</button>
      </form>
      <p className="muted">New to EventHub? <Link to="/signup">Create an account</Link></p>
    </section>
  );
}