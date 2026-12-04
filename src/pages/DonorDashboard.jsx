import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import { Stat, StatusBadge, Empty, fmt } from "../components.jsx";

export default function DonorDashboard() {
  const { user, donations, cancel } = useStore();
  const mine = donations.filter((d) => d.donorId === user.id);
  const active = mine.filter((d) => !["Delivered", "Cancelled", "Expired"].includes(d.status));
  const delivered = mine.filter((d) => d.status === "Delivered");
  return (
    <div className="container page">
      <div className="page-head">
        <div><h1 style={{ fontSize: "2rem" }}>{user.name}</h1><p className="muted">Your donations and their current status.</p></div>
        <Link to="/donor/new" className="btn accent">Post surplus food</Link>
      </div>
      <div className="grid">
        <Stat value={mine.length} label="Donations posted" />
        <Stat value={active.length} label="In progress" />
        <Stat value={delivered.reduce((s, d) => s + (d.served || 0), 0)} label="People served" />
      </div>
      <h2 style={{ margin: "32px 0 12px" }}>Donation history</h2>
      {mine.length === 0 ? <Empty>No donations yet. Post your first surplus food listing.</Empty> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Food</th><th>Quantity</th><th>Pickup window</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {mine.map((d) => (
                <tr key={d.id}>
                  <td>{d.food}</td>
                  <td>{d.qty} {d.unit}</td>
                  <td>{fmt(d.from)} to {fmt(d.to)}</td>
                  <td><StatusBadge status={d.status} /></td>
                  <td>
                    {["Posted", "Accepted"].includes(d.status) && <button className="btn danger" onClick={() => cancel(d.id)}>Cancel donation</button>}
                    {["Accepted", "Pickup Assigned", "In Transit"].includes(d.status) && <Link to="/tracking" className="btn ghost" style={{ marginLeft: 8 }}>Track</Link>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
