import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import { Stat } from "../components.jsx";

const STEPS = ["Donor lists food", "NGO accepts", "Pickup assigned", "In transit", "Delivered", "Impact recorded"];

export default function Home() {
  const { donations } = useStore();
  const delivered = donations.filter((d) => d.status === "Delivered");
  const served = delivered.reduce((s, d) => s + (d.served || 0), 0);
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Surplus food belongs on a plate, not in a bin.</h1>
          <p>FoodBridge connects restaurants, hotels and event venues with verified NGOs, and tracks every donation from kitchen to delivery.</p>
          <div className="row">
            <Link to="/register" className="btn accent">Donate surplus food</Link>
            <Link to="/register" className="btn ghost">Register your NGO</Link>
          </div>
          <div className="route" aria-label="How a donation moves">
            {STEPS.flatMap((s, i) => (i ? [<span key={"a" + i}>›</span>, <span key={s}>{s}</span>] : [<span key={s}>{s}</span>]))}
          </div>
        </div>
      </section>
      <div className="container page">
        <div className="grid">
          <Stat value={donations.length} label="Donations listed" />
          <Stat value={delivered.length} label="Donations delivered" />
          <Stat value={served} label="People served so far" />
        </div>
        <h2 style={{ marginTop: 40 }}>Built for everyone in the donation chain</h2>
        <div className="grid">
          <div className="card"><h3>Donors</h3><p>List surplus food with quantity and a pickup window, then follow it until it is delivered.</p></div>
          <div className="card"><h3>NGOs</h3><p>See verified donations in your area, accept what you can collect, and confirm delivery.</p></div>
          <div className="card"><h3>Administrators</h3><p>Verify NGOs, manage accounts and watch the impact dashboard.</p></div>
        </div>
      </div>
    </>
  );
}
