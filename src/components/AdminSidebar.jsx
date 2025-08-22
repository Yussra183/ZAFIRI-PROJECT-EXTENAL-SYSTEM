import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSidebar.css"; // Import your CSS styles

import {
  FaTachometerAlt,
  FaUsers,
  FaMoneyBillWave,
  FaFileAlt,
  FaFolderOpen,
  FaSignOutAlt,
} from "react-icons/fa";
import "./AdminSidebar.css"; // Hii itabeba styles zako

const AdminSidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { id: "users", label: "Manage Users", icon: <FaUsers /> },
    { id: "fees", label: "Manage Fees", icon: <FaMoneyBillWave /> },
    { id: "payments", label: "Manage Payments", icon: <FaFileAlt /> },
    { id: "applications", label: "Manage Applications", icon: <FaFolderOpen /> },
    { id: "documents", label: "Uploaded Documents", icon: <FaFileAlt /> },
  ];

  return (
    <div className="admin-sidebar">
      {/* Sidebar Header */}
      <h2 className="sidebar-title">Admin Panel</h2>

      {/* Sidebar Menu */}
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </li>
        ))}

        {/* Logout Button */}
        <li className="sidebar-item logout" onClick={onLogout}>
          <span className="sidebar-icon">
            <FaSignOutAlt />
          </span>
          <span className="sidebar-label">Logout</span>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
