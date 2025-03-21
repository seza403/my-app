import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// Import your CSS (containing both header/footer and signup form styles)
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
    <div className="page-container">
      {/* --- HEADER --- */}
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

      {/* --- SIGN-UP SECTION --- */}
      <div className="signup-page">
        <div className="signup-card">
          <h1>Sign Up</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <button type="submit" className="signup-btn">
              Sign Up
            </button>
          </form>
          <p className="tos-text">
            By signing up, you agree to the{" "}
            <a href="/terms">Terms of Service</a> and{" "}
            <a href="/privacy">Privacy Policy</a>.
          </p>
        </div>
      </div>

      {/* --- FOOTER --- */}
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

export default CreateAccountPage;
