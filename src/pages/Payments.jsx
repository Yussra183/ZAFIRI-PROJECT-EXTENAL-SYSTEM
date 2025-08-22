import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Payments.css";

const Payments = () => {
  const [controlNumbers, setControlNumbers] = useState([]);

  useEffect(() => {
    fetchControlNumbers();
  }, []);

  const fetchControlNumbers = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/control-numbers");
      setControlNumbers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="payments-container">
      <h2>My Payments</h2>
      <table className="payments-table">
        <thead>
          <tr>
            <th>Control Number</th>
            <th>Date/Time</th>
            <th>Purpose</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {controlNumbers.map((cn) => (
            <tr key={cn.id}>
              <td>{cn.controlNumber}</td>
              <td>{new Date(cn.generatedAt).toLocaleString()}</td>
              <td>{cn.purpose}</td>
              <td className={cn.used ? "used" : "not-used"}>
                {cn.used ? "Used" : "Not Used"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Payments;
