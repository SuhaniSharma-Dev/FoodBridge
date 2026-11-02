# FoodBridge Frontend (React + Vite)

## Run
    npm install
    npm run dev

## Pages (src/pages)
- Home            /
- Login           /login
- Register        /register (donor or NGO)
- Donor dashboard /donor
- New donation    /donor/new
- NGO dashboard   /ngo
- Tracking        /tracking (donors and NGOs)
- Admin panel     /admin
- Analytics       /analytics (admin)
- Not found       *

## Notes
- All data is mock data kept in memory in src/store.jsx. Replace the functions there with API calls when your backend is ready.
- Login is demo-only: any valid email and a 6+ character password works. Choose a role to see each dashboard.
- Statuses follow the report: Posted, Accepted, Pickup Assigned, In Transit, Delivered, Cancelled, Expired.
