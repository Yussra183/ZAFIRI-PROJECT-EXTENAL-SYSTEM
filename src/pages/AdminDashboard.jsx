import React, { useState, useEffect } from "react";
import AdminSidebar from "../components/AdminSidebar";
import ManageUsers from "./ManageUsers.jsx";
import ManageFees from "./ManageFees.jsx";
import ManagePayments from "./ManagePayments.jsx";
import ManageApplications from "./ManageApplications.jsx";
import UploadedDocuments from "./ManageDocuments.jsx";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); // default tab
  const [stats, setStats] = useState({
    users: 0,
    fees: 0,
    payments: 0,
    applications: 0,
    documents: 0,
  });

  // Fetch dashboard stats (for Dashboard tab)
  useEffect(() => {
    fetch("http://localhost:8080/api/admin/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));
  }, []);

  const handleLogout = () => {
    console.log("Logout clicked");
    // Add logout logic here
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="cards">
            <div className="card">
              <h3>Total Users</h3>
              <p>{stats.users}</p>
            </div>
            <div className="card">
              <h3>Total Fees</h3>
              <p>{stats.fees}</p>
            </div>
            <div className="card">
              <h3>Total Payments</h3>
              <p>{stats.payments}</p>
            </div>
            <div className="card">
              <h3>Total Applications</h3>
              <p>{stats.applications}</p>
            </div>
            <div className="card">
              <h3>Uploaded Documents</h3>
              <p>{stats.documents}</p>
            </div>
          </div>
        );
      case "users":
        return <ManageUsers />;
      case "fees":
        return <ManageFees />;
      case "payments":
        return <ManagePayments />;
      case "applications":
        return <ManageApplications />;
      case "documents":
        return <UploadedDocuments />;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="admin-container">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />
      <div className="admin-content">
        <h1>Admin Dashboard</h1>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
