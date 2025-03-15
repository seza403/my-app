import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./CreateAccountPage.css";

function CreateAccountPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth", formData);
      console.log("Account created:", res.data);
      navigate("/");
    } catch (err) {
      if (err.response) {
        console.error("Backend Error:", err.response.data);
        alert(err.response.data.msg || "Error creating account");
      } else {
        console.error("Network Error:", err);
        alert("Could not connect to server. Check if backend is running.");
      }
    }
  };

  return (
    <div className="eligibility-section-create">
      <div className="eligibility-content-create fade-in">
        <h1>Create Your Account</h1>
        <p className="eligibility-question-create">
          Fill in your details to create your account.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            required
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button className="eligibility-btn yes-create" type="submit">
            Create Account
          </button>
        </form>

        <Link className="eligibility-btn home-create" to="/">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default CreateAccountPage;
