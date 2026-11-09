import { useStore } from "../store.jsx";
import { Stat, StatusBadge, fmt } from "../components.jsx";

export default function AdminPanel() {
  const { ngos, donations, verifyNgo, cancel } = useStore();
  const pending = ngos.filter((n) => !n.verified);
  const live = donations.filter((d) => ["Posted", "Accepted"].includes(d.status));
  return (
    <div className="container page">
      <div className="page-head"><div><h1 style={{ fontSize: "2rem" }}>Admin panel</h1><p className="muted">Verify NGOs and keep listings healthy.</p></div></div>
      <div className="grid">
        <Stat value={ngos.length} label="Registered NGOs" />
        <Stat value={pending.length} label="Waiting for verification" />
        <Stat value={live.length} label="Open donations" />
      </div>
      <h2 style={{ margin: "32px 0 12px" }}>NGO verification</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>NGO</th><th>Registration no.</th><th>Service area</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {ngos.map((n) => (
              <tr key={n.id}>
                <td>{n.name}</td><td>{n.regNo}</td><td>{n.area}</td>
                <td><span className={"badge " + (n.verified ? "Delivered" : "Posted")}>{n.verified ? "Verified" : "Pending"}</span></td>
                <td>{n.verified
                  ? <button className="btn danger" onClick={() => verifyNgo(n.id, false)}>Revoke</button>
                  : <button className="btn" onClick={() => verifyNgo(n.id, true)}>Verify NGO</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 style={{ margin: "32px 0 12px" }}>Open donations</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Donor</th><th>Food</th><th>City</th><th>Window ends</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {live.map((d) => (
              <tr key={d.id}><td>{d.donor}</td><td>{d.food} ({d.qty} {d.unit})</td><td>{d.city}</td><td>{fmt(d.to)}</td><td><StatusBadge status={d.status} /></td>
                <td><button className="btn danger" onClick={() => cancel(d.id)}>Remove listing</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
