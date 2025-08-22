import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./Login.css";

const Login = ({ onShowRegistration, onLoginSuccess }) => { // Add onLoginSuccess prop
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Initialize useNavigate

  // Django backend URL
  const API_URL = "http://192.168.245.177:8000/api/login/";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!form.username.trim() || !form.password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: form.username,
          password: form.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Invalid username or password.");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        // Store user role information
        localStorage.setItem("is_admin", data.is_admin); // Store as string "true" or "false"
        localStorage.setItem("username", data.username); // Store username if needed
      }

      alert("Login successful!");
      console.log("Backend response:", data);

      // Call onLoginSuccess to inform parent component (App.js)
      if (onLoginSuccess) {
        onLoginSuccess(data.is_admin);
      }

      // Redirect based on role
      if (data.is_admin) {
        navigate("/admin-dashboard"); // Redirect to admin dashboard
      } else {
        navigate("/user-dashboard"); // Redirect to regular user dashboard
      }


    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}
        {loading && <p className="loading-message">Logging in...</p>}

        <button type="submit" disabled={loading} className="login-button">
          {loading ? "Logging In..." : "Login"}
        </button>
      </form>

      <p className="register-text">
        Don't have an account?{" "}
        <button
          className="register-button"
          onClick={onShowRegistration}
          disabled={loading}
        >
          Register
        </button>
      </p>
    </div>
  );
};

export default Login;
