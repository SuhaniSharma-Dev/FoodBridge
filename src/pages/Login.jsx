import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { Field } from "../components.jsx";

export default function Login() {
  const { login } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "", role: "donor" });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email address.";
    if (f.password.length < 6) er.password = "Password must have at least 6 characters.";
    setErr(er);
    if (Object.keys(er).length) return;
    login(f.role); // demo only: replace with a real API call
    nav("/" + f.role);
  };

  return (
    <div className="container">
      <form className="card auth stack" onSubmit={submit} noValidate>
        <h2>Log in</h2>
        <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set("email")} autoComplete="email" /></Field>
        <Field label="Password" error={err.password}><input type="password" value={f.password} onChange={set("password")} autoComplete="current-password" /></Field>
        <Field label="Log in as">
          <select value={f.role} onChange={set("role")}>
            <option value="donor">Donor</option><option value="ngo">NGO</option><option value="admin">Administrator</option>
          </select>
        </Field>
        <button className="btn">Log in</button>
        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
        <p className="muted" style={{ fontSize: ".85rem" }}>Demo mode: any valid email and a 6+ character password will work.</p>
      </form>
    </div>
  );
}
