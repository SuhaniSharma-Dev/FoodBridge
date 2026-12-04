import { NavLink, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { FLOW, useStore } from "./store.jsx";

const LINKS = {
  donor: [["/donor", "Dashboard"], ["/donor/new", "New donation"], ["/tracking", "Tracking"]],
  ngo: [["/ngo", "Available donations"], ["/tracking", "Pickups"]],
  admin: [["/admin", "Admin panel"], ["/analytics", "Analytics"]],
};

export function Layout({ children }) {
  const { user, logout, notes, markNotesRead } = useStore();
  const [open, setOpen] = useState(false);
  const unread = notes.filter((n) => !n.read).length;
  return (
    <>
      <header className="nav">
        <div className="container">
          <Link to="/" className="brand">Food<span>Bridge</span></Link>
          {(LINKS[user?.role] || [["/", "Home"]]).map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => "link" + (isActive ? " active" : "")}>{label}</NavLink>
          ))}
          {user ? (
            <>
              <button className="bell" onClick={() => { setOpen(!open); markNotesRead(); }} aria-expanded={open}>
                Notifications{unread ? ` (${unread})` : ""}
              </button>
              <button className="bell" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="link">Log in</NavLink>
              <Link to="/register" className="btn accent">Join FoodBridge</Link>
            </>
          )}
        </div>
      </header>
      {open && user && (
        <div className="container" style={{ marginTop: 12 }}>
          <div className="card stack">
            <h3>Notifications</h3>
            {notes.length === 0 ? <p className="muted">Nothing new yet.</p> : notes.slice(0, 6).map((n) => <div key={n.id}>{n.text}</div>)}
          </div>
        </div>
      )}
      <main>{children}</main>
      <footer className="footer"><div className="container">FoodBridge: turning surplus food into meals.</div></footer>
    </>
  );
}

export function Guard({ role, children }) {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={"/" + user.role} replace />;
  return children;
}

export const StatusBadge = ({ status }) => <span className={"badge " + status}>{status}</span>;

export const Stat = ({ value, label }) => (
  <div className="stat"><b>{value}</b><span className="muted">{label}</span></div>
);

export function Timeline({ status }) {
  const at = FLOW.indexOf(status);
  return (
    <>
      <ol className="timeline" aria-label={"Donation status: " + status}>
        {FLOW.map((s, i) => <li key={s} className={i <= at ? "done" : ""}>{s}</li>)}
      </ol>
      {at < 0 && <StatusBadge status={status} />}
    </>
  );
}

export const Field = ({ label, error, children }) => (
  <div className="field"><label>{label}</label>{children}{error && <span className="err" role="alert">{error}</span>}</div>
);

export const Empty = ({ children }) => <div className="card flat">{children}</div>;

export const fmt = (iso) => (iso ? new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "–");
