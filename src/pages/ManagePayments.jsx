import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManagePayments.css";

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);
  const [userSearch, setUserSearch] = useState("");

  // Fetch all payments
  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/payments");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Update payment status (Pending -> Paid)
  const updateStatus = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/payments/${id}/status`, { status: "Paid" });
      fetchPayments(); 
    } catch (err) {
      console.error(err);
    }
  };

  // Filter payments by user
  const filteredPayments = payments.filter(p =>
    p.user.toLowerCase().includes(userSearch.toLowerCase())
  );

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="manage-payments">
      <h2>Manage Payments</h2>

      {/* Search by User */}
      <div className="filters">
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search by User"
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
          />
          <span className="search-icon">&#128269;</span>
        </div>
      </div>

      {/* Payment Table */}
      <table>
        <thead>
          <tr>
            <th>Control Number</th>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Payment Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.map(payment => (
            <tr key={payment.id}>
              <td>{payment.controlNumber}</td>
              <td>{payment.user}</td>
              <td>{payment.amount}</td>
              <td className={payment.status === "Paid" ? "status-paid" : "status-pending"}>
                {payment.status}
              </td>
              <td>{payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString() : "-"}</td>
              <td>
                {payment.status === "Pending" ? (
                  <button onClick={() => updateStatus(payment.id)}>Mark as Paid</button>
                ) : (
                  <span className="status-paid">Paid</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManagePayments;
