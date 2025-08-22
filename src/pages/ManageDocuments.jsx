import React, { useEffect, useState } from "react";
import "./ManageDocuments.css";

const ManageDocuments = () => {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/documents") // API ya documents
      .then((res) => res.json())
      .then((data) => setDocuments(data))
      .catch(() => setDocuments([]));
  }, []);

  return (
    <div className="manage-documents-container">
      <h2>Uploaded Documents</h2>
      <table className="documents-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Applicant</th>
            <th>Document Type</th>
            <th>File Name</th>
            <th>Status</th>
            <th>Uploaded At</th>
          </tr>
        </thead>
        <tbody>
          {documents.length > 0 ? (
            documents.map((doc, index) => (
              <tr key={doc.id}>
                <td>{index + 1}</td>
                <td>{doc.userName}</td>
                <td>{doc.type}</td>
                <td>{doc.name}</td>
                <td>{doc.status}</td>
                <td>{new Date(doc.uploadedAt).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No documents uploaded yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageDocuments;
