import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaClock, FaMapMarkerAlt, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import "./EligibleSuccessPage.css";

function EligibleSuccessPage() {
  return (
    <div className="page-container">
      {/* Header */}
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

      {/* Main Success Section */}
      <div className="eligibility-section">
        <div className="eligibility-content fade-in">
          <FaCheckCircle className="success-icon" />
          <h1>Congratulations!</h1>
          <p className="eligibility-question">
            You're eligible for our medical services. To get started, create an account with us.
          </p>
          <Link to="/create-account">
            <button className="eligibility-btn yes">Create an Account</button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="social-icons">
            <a href="https://facebook.com"><FaFacebook /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
          </div>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#terms">Terms</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
          <div className="footer-contact">
            <div className="contact-item">
              <FaClock /> Mon - Sun: 8:00 AM - 5:30 PM
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt /> Melbourne, Australia
            </div>
            <div className="contact-item">
              <FaEnvelope /> info@greenclinic.com.au
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Green Clinic. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default EligibleSuccessPage;
