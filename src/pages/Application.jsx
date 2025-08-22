import React from "react";
import "./Application.css"; // import css

const Application = () => {
  return (
    <div className="application-container">
      <h2>My Application</h2>
      <p>Here you can view and manage your applications.</p>

      <table className="application-table">
        <thead>
          <tr>
            <th>Application ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>#001</td>
            <td>2025-08-20</td>
            <td>Pending</td>
            <td>
              <button className="view-btn">View</button>
            </td>
          </tr>
          <tr>
            <td>#002</td>
            <td>2025-08-18</td>
            <td>Approved</td>
            <td>
              <button className="view-btn">View</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Application;
