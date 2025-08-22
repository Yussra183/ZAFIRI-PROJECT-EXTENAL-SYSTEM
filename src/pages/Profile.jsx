import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/user/profile");
      setUser(res.data);
      setFormData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await axios.put("http://localhost:8080/api/user/profile", formData);
      setUser(formData);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="profile-container">
      <h2>User Profile</h2>

      <div className="profile-field">
        <label>Name:</label>
        {editing ? (
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        ) : (
          <span>{user.name}</span>
        )}
      </div>

      <div className="profile-field">
        <label>Email:</label>
        {editing ? (
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        ) : (
          <span>{user.email}</span>
        )}
      </div>

      <div className="profile-field">
        <label>Phone:</label>
        {editing ? (
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        ) : (
          <span>{user.phone}</span>
        )}
      </div>

      {editing ? (
        <button className="save-btn" onClick={handleSave}>
          Save
        </button>
      ) : (
        <button className="edit-btn" onClick={() => setEditing(true)}>
          Edit Profile
        </button>
      )}
    </div>
  );
};

export default Profile;
