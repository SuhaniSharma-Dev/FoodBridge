import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore, CITIES } from "../store.jsx";
import { Field } from "../components.jsx";

const local = (h) => new Date(Date.now() + h * 3600e3).toISOString().slice(0, 16);

export default function NewDonation() {
  const { user, addDonation } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ food: "", qty: "", unit: "portions", city: user.city || CITIES[0], from: local(1), to: local(4), notes: "" });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.food.trim()) er.food = "Describe the food you are donating.";
    if (!(Number(f.qty) > 0)) er.qty = "Quantity must be greater than zero.";
    if (new Date(f.to) <= new Date()) er.to = "The pickup window must end in the future.";
    else if (new Date(f.to) <= new Date(f.from)) er.to = "The window must end after it starts.";
    setErr(er);
    if (Object.keys(er).length) return;
    addDonation({ food: f.food.trim(), qty: Number(f.qty), unit: f.unit, city: f.city, from: f.from, to: f.to, notes: f.notes });
    nav("/donor");
  };

  return (
    <div className="container page">
      <form className="card stack" style={{ maxWidth: 760, margin: "0 auto" }} onSubmit={submit} noValidate>
        <h2>Post surplus food</h2>
        <p className="muted">Only safe, edible food should be listed. Verified NGOs near you will be notified.</p>
        <div className="form">
          <div className="full"><Field label="What food is it?" error={err.food}><input value={f.food} onChange={set("food")} placeholder="For example: cooked rice and dal" /></Field></div>
          <Field label="Quantity" error={err.qty}><input type="number" min="0" step="0.01" value={f.qty} onChange={set("qty")} /></Field>
          <Field label="Unit"><select value={f.unit} onChange={set("unit")}><option>portions</option><option>kg</option></select></Field>
          <Field label="Pickup city"><select value={f.city} onChange={set("city")}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Pickup window starts"><input type="datetime-local" value={f.from} onChange={set("from")} /></Field>
          <Field label="Pickup window ends" error={err.to}><input type="datetime-local" value={f.to} onChange={set("to")} /></Field>
          <div className="full"><Field label="Notes for the NGO (optional)"><textarea rows="3" value={f.notes} onChange={set("notes")} /></Field></div>
        </div>
        <div className="row"><button className="btn">Post donation</button><button type="button" className="btn ghost" onClick={() => nav("/donor")}>Cancel</button></div>
      </form>
    </div>
  );
}
