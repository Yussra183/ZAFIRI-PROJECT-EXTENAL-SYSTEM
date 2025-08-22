import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import "./App.css";

function App() {
// Temporary state for development
const isLoggedIn = true; // force logged in
const isAdmin = true; // force admin

return (
<Router>
<div className="app-container">
<Routes>
{/* Admin Dashboard (default route for now) */}
<Route path="/" element={<AdminDashboard />} />

{/* Keep login & registration routes for later */}
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Registration />} />

{/* User dashboard (optional for now) */}
<Route path="/user-dashboard" element={<UserDashboard />} />
</Routes>
</div>
</Router>
);
}

export default App;