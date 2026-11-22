import { createContext, useContext, useState } from "react";

// ---- Shared constants -------------------------------------------------
export const FLOW = ["Posted", "Accepted", "Pickup Assigned", "In Transit", "Delivered"];
export const CITIES = ["Mathura", "Agra", "Vrindavan", "Delhi"];
export const DONOR_TYPES = ["Restaurant", "Hotel", "Caterer", "Event Venue", "Other"];

// ---- Mock data (replace with API calls when the backend is ready) -----
const seedNgos = [
  { id: "n1", name: "Sample NGO One", regNo: "REG-1001", area: "Mathura", verified: true },
  { id: "n2", name: "Sample NGO Two", regNo: "REG-1002", area: "Agra", verified: false },
  { id: "n3", name: "Sample NGO Three", regNo: "REG-1003", area: "Agra", verified: true },
];

const inHours = (h) => new Date(Date.now() + h * 3600e3).toISOString().slice(0, 16);

const seedDonations = [
  { id: 1, donorId: "d1", donor: "Sample Restaurant", type: "Restaurant", city: "Mathura", food: "Cooked meals", qty: 40, unit: "portions", from: inHours(1), to: inHours(4), status: "Posted", ngoId: null },
  { id: 2, donorId: "d2", donor: "Sample Hotel", type: "Hotel", city: "Agra", food: "Bread and pastries", qty: 12, unit: "kg", from: inHours(2), to: inHours(6), status: "Posted", ngoId: null },
  { id: 3, donorId: "d1", donor: "Sample Restaurant", type: "Restaurant", city: "Mathura", food: "Rice and dal", qty: 60, unit: "portions", from: inHours(-6), to: inHours(-3), status: "Delivered", ngoId: "n1", carrier: "Volunteer 1", scheduled: inHours(-5), served: 55 },
  { id: 4, donorId: "d3", donor: "Sample Wedding Venue", type: "Event Venue", city: "Mathura", food: "Mixed buffet items", qty: 120, unit: "portions", from: inHours(-2), to: inHours(2), status: "In Transit", ngoId: "n1", carrier: "Volunteer 2", scheduled: inHours(-1) },
  { id: 5, donorId: "d1", donor: "Sample Restaurant", type: "Restaurant", city: "Mathura", food: "Fruit and salad", qty: 8, unit: "kg", from: inHours(3), to: inHours(7), status: "Accepted", ngoId: "n1" },
];

export const DEMO_USERS = {
  donor: { id: "d1", role: "donor", name: "Sample Restaurant", type: "Restaurant", city: "Mathura" },
  ngo: { id: "n1", role: "ngo", name: "Sample NGO One" },
  admin: { id: "a1", role: "admin", name: "Administrator" },
};

// ---- Store --------------------------------------------------------------
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [donations, setDonations] = useState(seedDonations);
  const [ngos, setNgos] = useState(seedNgos);
  const [notes, setNotes] = useState([{ id: 1, text: "Welcome to FoodBridge.", read: false }]);

  const note = (text) => setNotes((n) => [{ id: Date.now() + Math.random(), text, read: false }, ...n]);
  const patch = (id, changes) => setDonations((list) => list.map((d) => (d.id === id ? { ...d, ...changes } : d)));

  const api = {
    user, donations, ngos, notes,
    login: (role) => setUser(DEMO_USERS[role]),
    logout: () => setUser(null),
    markNotesRead: () => setNotes((n) => n.map((x) => ({ ...x, read: true }))),
    addDonation: (d) => {
      setDonations((l) => [{ ...d, id: Date.now(), donorId: user.id, donor: user.name, type: user.type || "Other", status: "Posted", ngoId: null }, ...l]);
      note("Donation posted. Verified NGOs in " + d.city + " have been notified.");
    },
    accept: (id) => { patch(id, { status: "Accepted", ngoId: user.id }); note("Donation accepted. Assign a pickup next."); },
    assignPickup: (id, carrier, scheduled) => { patch(id, { status: "Pickup Assigned", carrier, scheduled }); note("Pickup assigned to " + carrier + "."); },
    markInTransit: (id) => { patch(id, { status: "In Transit" }); note("Pickup is now in transit."); },
    deliver: (id, served) => { patch(id, { status: "Delivered", served: Number(served) }); note("Delivery confirmed and added to analytics."); },
    cancel: (id) => { patch(id, { status: "Cancelled" }); note("Donation cancelled."); },
    verifyNgo: (id, verified) => setNgos((l) => l.map((n) => (n.id === id ? { ...n, verified } : n))),
    register: (role, data) => {
      const id = role === "ngo" ? "n" + Date.now() : DEMO_USERS[role].id;
      if (role === "ngo") setNgos((l) => [...l, { id, name: data.name, regNo: data.regNo, area: data.city, verified: false }]);
      setUser({ ...DEMO_USERS[role], id, name: data.name, city: data.city });
    },
  };
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
