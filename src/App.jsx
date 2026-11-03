import { Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "./store.jsx";
import { Layout, Guard } from "./components.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DonorDashboard from "./pages/DonorDashboard.jsx";
import NewDonation from "./pages/NewDonation.jsx";
import NgoDashboard from "./pages/NgoDashboard.jsx";
import Tracking from "./pages/Tracking.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import Analytics from "./pages/Analytics.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/donor" element={<Guard role="donor"><DonorDashboard /></Guard>} />
        <Route path="/donor/new" element={<Guard role="donor"><NewDonation /></Guard>} />
        <Route path="/ngo" element={<Guard role="ngo"><NgoDashboard /></Guard>} />
        <Route path="/tracking" element={<TrackingGate />} />
        <Route path="/admin" element={<Guard role="admin"><AdminPanel /></Guard>} />
        <Route path="/analytics" element={<Guard role="admin"><Analytics /></Guard>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

// Tracking is shared by donors and NGOs, so it only needs a logged-in user.
function TrackingGate() {
  const { user } = useStore();
  if (!user || user.role === "admin") return <Navigate to={user ? "/admin" : "/login"} replace />;
  return <Tracking />;
}
