import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./LoginPage.css";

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
    <div className="page-container">
      {/* --- HEADER (Optional) --- */}
      <header className="navbar">
        <div className="logo">Green Clinic</div>
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="consult-btn">Book Consultation</button>
      </header>

      {/* --- LOGIN SECTION --- */}
      <div className="login-page">
        <div className="login-card fade-in">
          <h1>Login</h1>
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
            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="register-link">
            Don't have an account? <Link to="/create-account">Sign Up</Link>
          </p>

          <Link className="back-home-btn" to="/">
            Go Back Home
          </Link>
        </div>
      </div>

      {/* --- FOOTER (Optional) --- */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#terms">Terms</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Green Clinic. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LoginPage;
