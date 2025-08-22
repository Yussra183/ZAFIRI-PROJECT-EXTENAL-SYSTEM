// src/pages/UserDashboard.jsx
import React, { useState } from "react";
import UserSidebar from "../components/UserSidebar";
import UserPayments from "./Payments";
import UserApplication from "./Application";
import UserProfile from "./Profile";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); // default dashboard

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="welcome-message">
            <h2>Welcome to Your Dashboard</h2>
            <p>Use the sidebar to navigate through your applications, payments, and profile.</p>
          </div>
        );
      case "payments":
        return <UserPayments />;
      case "application":
        return <UserApplication />;
      case "profile":
        return <UserProfile />;
      default:
        return (
          <div className="welcome-message">
            <h2>Welcome to Your Dashboard</h2>
          </div>
        );
    }
  };

  return (
    <div className="user-dashboard-container">
      <UserSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="user-dashboard-content">{renderContent()}</div>
    </div>
  );
};

export default UserDashboard;
