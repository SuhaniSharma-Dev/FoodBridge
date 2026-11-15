import { useStore, FLOW, DONOR_TYPES } from "../store.jsx";
import { Stat } from "../components.jsx";

const Bars = ({ rows }) => {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return rows.map(([label, n]) => (
    <div className="bar" key={label}><span>{label}</span><i style={{ width: (n / max) * 100 + "%" }} /><b>{n}</b></div>
  ));
};

export default function Analytics() {
  const { donations, ngos } = useStore();
  const delivered = donations.filter((d) => d.status === "Delivered");
  const sum = (u) => delivered.filter((d) => d.unit === u).reduce((s, d) => s + d.qty, 0);
  const served = delivered.reduce((s, d) => s + (d.served || 0), 0);
  const active = donations.filter((d) => ["Accepted", "Pickup Assigned", "In Transit"].includes(d.status)).length;
  const byStatus = [...FLOW, "Cancelled", "Expired"].map((s) => [s, donations.filter((d) => d.status === s).length]);
  const byType = DONOR_TYPES.map((t) => [t, donations.filter((d) => d.type === t).length]);
  return (
    <div className="container page">
      <div className="page-head"><div><h1 style={{ fontSize: "2rem" }}>Impact analytics</h1><p className="muted">Live totals from all donations on the platform.</p></div></div>
      <div className="grid">
        <Stat value={`${sum("portions")} portions`} label={`and ${sum("kg")} kg of food delivered`} />
        <Stat value={delivered.length} label="Completed pickups" />
        <Stat value={active} label="Active donations" />
        <Stat value={ngos.filter((n) => n.verified).length} label="Verified NGO partners" />
        <Stat value={served} label="Beneficiaries reached" />
      </div>
      <div className="grid" style={{ marginTop: 24 }}>
        <section className="card"><h3>Donations by status</h3><Bars rows={byStatus} /></section>
        <section className="card"><h3>Donations by donor type</h3><Bars rows={byType} /></section>
      </div>
    </div>
  );
}
