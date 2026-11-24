import { useState } from "react";
import { useStore } from "../store.jsx";
import { Timeline, Empty, fmt } from "../components.jsx";

function NgoActions({ d }) {
  const { assignPickup, markInTransit, deliver } = useStore();
  const [carrier, setCarrier] = useState("");
  const [when, setWhen] = useState(new Date(Date.now() + 3600e3).toISOString().slice(0, 16));
  const [served, setServed] = useState("");
  if (d.status === "Accepted") return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (carrier.trim()) assignPickup(d.id, carrier.trim(), when); }}>
      <input aria-label="Carrier name" placeholder="Carrier name" value={carrier} onChange={(e) => setCarrier(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid var(--line)" }} />
      <input aria-label="Pickup time" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid var(--line)" }} />
      <button className="btn" disabled={!carrier.trim()}>Assign pickup</button>
    </form>
  );
  if (d.status === "Pickup Assigned") return <button className="btn" onClick={() => markInTransit(d.id)}>Mark as in transit</button>;
  if (d.status === "In Transit") return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (Number(served) >= 0 && served !== "") deliver(d.id, served); }}>
      <input aria-label="People served" type="number" min="0" placeholder="People served" value={served} onChange={(e) => setServed(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid var(--line)" }} />
      <button className="btn accent" disabled={served === ""}>Confirm delivery</button>
    </form>
  );
  return null;
}

export default function Tracking() {
  const { user, donations } = useStore();
  const list = donations.filter((d) => (user.role === "ngo" ? d.ngoId === user.id : d.donorId === user.id) && d.status !== "Cancelled");
  return (
    <div className="container page">
      <div className="page-head"><div><h1 style={{ fontSize: "2rem" }}>{user.role === "ngo" ? "Your pickups" : "Donation tracking"}</h1><p className="muted">Each donation moves from Posted to Delivered.</p></div></div>
      {list.length === 0 ? <Empty>Nothing to track yet.</Empty> : (
        <div className="stack">
          {list.map((d) => (
            <article key={d.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <h3>{d.food} <span className="muted" style={{ fontWeight: 400 }}>· {d.qty} {d.unit}</span></h3>
                <span className="muted">{d.donor} · {d.city}</span>
              </div>
              <Timeline status={d.status} />
              {d.carrier && <p className="muted">Carrier: {d.carrier}, scheduled {fmt(d.scheduled)}</p>}
              {d.status === "Delivered" && <p className="muted">Delivered. People served: {d.served ?? "–"}</p>}
              {user.role === "ngo" && <NgoActions d={d} />}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
