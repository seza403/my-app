import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./home.css"; // Using the same CSS as CreateAccountPage

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      console.log("Login successful:", res.data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      if (err.response) {
        console.error("Backend Error:", err.response.data);
        alert(err.response.data.msg || "Error logging in");
      } else {
        console.error("Network Error:", err.message);
        alert("Could not connect to server. Check if backend is running.");
      }
    }
  };

  return (
    <div className="eligibility-section">
      <div className="eligibility-content fade-in">
        <h1>Welcome Back</h1>
        <p className="eligibility-question">Enter your credentials to access your account.</p>
        <form onSubmit={handleSubmit}>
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
          <button className="eligibility-btn yes" type="submit">
            Login
          </button>
        </form>
        <p className="register-link">
          Don't have an account? <Link to="/create-account">Sign Up</Link>
        </p>
        <Link className="eligibility-btn home" to="/">Go Back Home</Link>
      </div>
    </div>
  );
}

export default LoginPage;
