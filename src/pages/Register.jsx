import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore, CITIES, DONOR_TYPES } from "../store.jsx";
import { Field } from "../components.jsx";

export default function Register() {
  const { register } = useStore();
  const nav = useNavigate();
  const [role, setRole] = useState("donor");
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", city: CITIES[0], regNo: "", type: DONOR_TYPES[0] });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Enter the name of your organization.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(f.phone)) er.phone = "Enter a 10-digit phone number.";
    if (f.password.length < 6) er.password = "Password must have at least 6 characters.";
    if (role === "ngo" && !f.regNo.trim()) er.regNo = "Registration number is needed for verification.";
    setErr(er);
    if (Object.keys(er).length) return;
    register(role, f);
    nav("/" + role);
  };

  return (
    <div className="container page">
      <form className="card stack" style={{ maxWidth: 720, margin: "0 auto" }} onSubmit={submit} noValidate>
        <h2>Create your account</h2>
        <div className="row" role="radiogroup" aria-label="Account type">
          {[["donor", "I have surplus food"], ["ngo", "I represent an NGO"]].map(([v, l]) => (
            <button type="button" key={v} className={"btn" + (role === v ? "" : " ghost")} aria-pressed={role === v} onClick={() => setRole(v)}>{l}</button>
          ))}
        </div>
        <div className="form">
          <Field label={role === "ngo" ? "NGO name" : "Restaurant, hotel or venue name"} error={err.name}><input value={f.name} onChange={set("name")} /></Field>
          <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set("email")} /></Field>
          <Field label="Phone" error={err.phone}><input inputMode="numeric" value={f.phone} onChange={set("phone")} /></Field>
          <Field label="Password" error={err.password}><input type="password" value={f.password} onChange={set("password")} autoComplete="new-password" /></Field>
          <Field label={role === "ngo" ? "Service area" : "City"}><select value={f.city} onChange={set("city")}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          {role === "donor" ? (
            <Field label="Business type"><select value={f.type} onChange={set("type")}>{DONOR_TYPES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          ) : (
            <Field label="Registration number" error={err.regNo}><input value={f.regNo} onChange={set("regNo")} /></Field>
          )}
        </div>
        {role === "ngo" && <div className="notice">An administrator verifies every NGO before it can accept donations.</div>}
        <button className="btn">Create account</button>
      </form>
    </div>
  );
}
