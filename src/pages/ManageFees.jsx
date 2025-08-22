import React, { useState, useEffect } from "react";
import "./ManageFees.css";

const ManageFees = () => {
  const [fees, setFees] = useState([]);
  const [form, setForm] = useState({ researchType: "", amount: "", description: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    // Simulated fetch from backend
    const initialFees = [
      {
        id: 1,
        researchType: "student",
        amount: 100000,
        description: "local student fee",
        createdAt: "2025-08-22",
        updatedAt: "2025-08-22",
      },
      {
        id: 2,
        researchType: "foreign_student",
        amount: 1000000,
        description: "international fee",
        createdAt: "2025-08-22",
        updatedAt: "2025-08-22",
      },
    ];
    setFees(initialFees);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.researchType || !form.amount || !form.description) return;

    const now = new Date().toISOString().split("T")[0];

    if (editId) {
      // Edit fee
      setFees(
        fees.map((fee) =>
          fee.id === editId
            ? { ...fee, ...form, updatedAt: now }
            : fee
        )
      );
      setEditId(null);
    } else {
      // Add new fee
      const newFee = {
        id: fees.length + 1,
        ...form,
        createdAt: now,
        updatedAt: now,
      };
      setFees([...fees, newFee]);
    }

    setForm({ researchType: "", amount: "", description: "" });
  };

  const handleEdit = (fee) => {
    setForm({
      researchType: fee.researchType,
      amount: fee.amount,
      description: fee.description,
    });
    setEditId(fee.id);
  };

  const handleDelete = (id) => {
    setFees(fees.filter((fee) => fee.id !== id));
  };

  return (
    <div className="manage-fees-container">
      <h2>Manage Fees</h2>

      <form className="add-fee-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="researcherType"
          placeholder="Research Type"
          value={form.researchType}
          onChange={handleChange}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <button type="submit">{editId ? "Update Fee" : "Add Fee"}</button>
      </form>

      <table className="fees-table">
        <thead>
          <tr>
            <th>Research Type</th>
            <th>Amount</th>
            <th>Description</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fees.map((fee) => (
            <tr key={fee.id}>
              <td>{fee.researchType}</td>
              <td>{fee.amount.toLocaleString()} TZS</td>
              <td>{fee.description}</td>
              <td>{fee.createdAt}</td>
              <td>{fee.updatedAt}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(fee)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(fee.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageFees;
