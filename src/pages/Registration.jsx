import React, { useState } from "react";
import "./Registration.css";

const Registration = ({ onShowLogin }) => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const API_URL = "http://192.168.245.177:8000/api/register/";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(null);
    if (successMessage) setSuccessMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (
      !form.name.trim() ||
      !form.username.trim() ||
      !form.email.trim() ||
      !form.phoneNumber.trim() ||
      !form.password.trim() ||
      !form.confirmPassword.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.name,
          username: form.username,
          email: form.email,
          phone_number: form.phoneNumber,
          password: form.password
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Registration failed.");
      }

      setSuccessMessage("Registration successful! Redirecting to login...");
      setTimeout(() => {
        onShowLogin();
      }, 2000);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label htmlFor="fullName">Full Name:</label>
          <input type="text" id="fullName" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="regUsername">Username:</label>
          <input type="text" id="regUsername" name="username" value={form.username} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="regEmail">Email:</label>
          <input type="email" id="regEmail" name="email" value={form.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number:</label>
          <input type="tel" id="phoneNumber" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="regPassword">Password:</label>
          <input type="password" id="regPassword" name="password" value={form.password} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input type="password" id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
        </div>

        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
        {loading && <p className="loading-message">Registering...</p>}

        <button type="submit" disabled={loading} className="registration-button">
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <p className="login-text">
        Already have an account?{" "}
        <button className="login-link-button" onClick={onShowLogin} disabled={loading}>
          Login
        </button>
      </p>
    </div>
  );
};

export default Registration;