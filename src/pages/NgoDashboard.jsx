import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore, CITIES } from "../store.jsx";
import { Stat, Empty, StatusBadge, fmt } from "../components.jsx";

export default function NgoDashboard() {
  const { user, ngos, donations, accept } = useStore();
  const me = ngos.find((n) => n.id === user.id) || { verified: false, area: "Mathura" };
  const [city, setCity] = useState(me.area);
  const [q, setQ] = useState("");
  const open = donations.filter((d) => d.status === "Posted" && (city === "All" || d.city === city) && d.food.toLowerCase().includes(q.toLowerCase()));
  const mine = donations.filter((d) => d.ngoId === user.id);

  return (
    <div className="container page">
      <div className="page-head"><div><h1 style={{ fontSize: "2rem" }}>{user.name}</h1><p className="muted">Donations waiting for pickup.</p></div></div>
      {!me.verified && <div className="notice" style={{ marginBottom: 16 }}>Your NGO is waiting for verification. You can browse donations, but accepting is turned off until an administrator approves you.</div>}
      <div className="grid" style={{ marginBottom: 24 }}>
        <Stat value={open.length} label="Available now" />
        <Stat value={mine.filter((d) => d.status !== "Delivered").length} label="Accepted, not yet delivered" />
        <Stat value={mine.filter((d) => d.status === "Delivered").length} label="Delivered" />
      </div>
      <div className="row" style={{ marginBottom: 16 }}>
        <select aria-label="Filter by city" value={city} onChange={(e) => setCity(e.target.value)} className="field" style={{ padding: 10, borderRadius: 8, border: "1px solid var(--line)" }}>
          {["All", ...CITIES].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input aria-label="Search food" placeholder="Search by food type" value={q} onChange={(e) => setQ(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid var(--line)", minWidth: 220 }} />
      </div>
      {open.length === 0 ? <Empty>No donations match these filters right now. Try another city.</Empty> : (
        <div className="grid">
          {open.map((d) => (
            <article key={d.id} className="card stack">
              <div className="row" style={{ justifyContent: "space-between" }}><h3>{d.food}</h3><StatusBadge status={d.status} /></div>
              <p className="muted" style={{ margin: 0 }}>{d.donor} · {d.city}</p>
              <p style={{ margin: 0 }}><b>{d.qty} {d.unit}</b></p>
              <p className="muted" style={{ margin: 0 }}>Pickup between {fmt(d.from)} and {fmt(d.to)}</p>
              <button className="btn" disabled={!me.verified} onClick={() => accept(d.id)}>Accept donation</button>
            </article>
          ))}
        </div>
      )}
      {mine.length > 0 && <p style={{ marginTop: 24 }}><Link to="/tracking" className="btn ghost">Manage your pickups</Link></p>}
    </div>
  );
}
