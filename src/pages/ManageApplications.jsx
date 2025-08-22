import React, { useEffect, useState } from "react";
import "./ManageApplications.css";

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/applications") // badilisha na API yako
      .then((res) => res.json())
      .then((data) => setApplications(data))
      .catch(() => setApplications([]));
  }, []);

  const handleApprove = (id) => {
    console.log("Approve application:", id);
    // API call ya approve
  };

  const handleReject = (id) => {
    console.log("Reject application:", id);
    // API call ya reject
  };

  return (
    <div className="manage-applications-container">
      <h2>Manage Applications</h2>
      <table className="applications-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Applicant Name</th>
            <th>Fee Status</th>
            <th>Certificate Type</th>
            <th>Documents Uploaded?</th>
            <th>Date Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.length > 0 ? (
            applications.map((app, index) => (
              <tr key={app.id}>
                <td>{index + 1}</td>
                <td>{app.userName}</td>
                <td>{app.feeVerified ? "Verified" : "Pending"}</td>
                <td>{app.certificateType}</td>
                <td>{app.documents && app.documents.length > 0 ? "Yes" : "No"}</td>
                <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                <td>
                  {!app.approved ? (
                    <>
                      <button
                        className="edit-btn"
                        onClick={() => handleApprove(app.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleReject(app.id)}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "green" }}>Approved</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No applications found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageApplications;
