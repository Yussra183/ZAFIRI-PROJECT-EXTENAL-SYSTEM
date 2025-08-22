// src/components/UserSidebar.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, CreditCard, FileText, User, LogOut, Menu } from "lucide-react";
import "./UserSidebar.css";

const UserSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Toggle button */}
      <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
        <Menu size={20} />
      </button>

      <h2 className="sidebar-title">{!collapsed && "User Panel"}</h2>
      
      <nav>
        <ul>
          <li>
            <NavLink to="/user" end>
              <LayoutDashboard size={18} /> {!collapsed && <span>Dashboard</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/user/payments">
              <CreditCard size={18} /> {!collapsed && <span>Payments</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/user/application">
              <FileText size={18} /> {!collapsed && <span>Application</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/user/profile">
              <User size={18} /> {!collapsed && <span>Profile</span>}
            </NavLink>
          </li>
        </ul>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={18} /> {!collapsed && <span>Logout</span>}
      </button>
    </aside>
  );
};

export default UserSidebar;
