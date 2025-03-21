// EligibilityPage.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Import icons (ensure these packages are installed)
import { TiHome } from "react-icons/ti";
import { FaFacebook, FaInstagram, FaPhone, FaClock } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

// Import the shared CSS file
import "./EligibilityPage.css";

function EligibilityPage() {
  const questions = [
    "Are you over 18 years old?",
    "Do you currently reside in Australia?",
    "Do you have a diagnosed medical condition that has persisted for over three months?",
    "Have you tried other first-line management pathways for your condition without success or with significant side effects?",
    "Are you currently being treated for or have a history of substance abuse?",
    "Do you have a history of severe or unstable mental health conditions such as schizophrenia, bipolar disorder, or suicidal ideation?"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState("");
  const [animating, setAnimating] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    setError("");
    if (answer === "yes") {
      if (currentIndex < questions.length - 1) {
        setAnimating(true);
        setTimeout(() => {
          setCurrentIndex(currentIndex + 1);
          setAnimating(false);
        }, 500);
      } else {
        // All questions answered with yes
        navigate("/eligible-success");
      }
    } else {
      setError("You must answer 'Yes' to proceed.");
    }
  };

  return (
    <div className="home-container">
      {/* --- Navigation Bar --- */}
      <header className="navbar">
        <div className="logo">HealthCare Clinic</div>
        <nav className="nav-links">
          <Link to="/">
            <TiHome style={{ marginRight: "6px", verticalAlign: "middle" }} />
            Home
          </Link>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="consult-btn">Book Consultation</button>
      </header>

      {/* --- Header Section with Title & Tagline --- */}
      <div className="eligibility-header">
        <h1>Am I Eligible?</h1>
        <p className="tagline">Your Health, Our Priority</p>
      </div>

      {/* --- Main Eligibility Section --- */}
      <section className="eligibility-section">
        <div className={`eligibility-content ${animating ? "fade-out" : "fade-in"}`}>
          <p className="eligibility-question">{questions[currentIndex]}</p>
          {error && <p className="error-message">{error}</p>}
          <div className="eligibility-buttons">
            <button onClick={() => handleAnswer("yes")} className="eligibility-btn yes">
              Yes
            </button>
            <button onClick={() => handleAnswer("no")} className="eligibility-btn no">
              No
            </button>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="footer">
        <div className="footer-container">
          {/* Contact Information */}
          <div className="footer-section">
            <div className="contact-item">
              <FaPhone /> +61 000 000 000
            </div>
            <div className="contact-item">
              <MdEmail /> info@healthcareclinic.com.au
            </div>
            <div className="contact-item">
              <FaLocationDot /> Melbourne, Australia
            </div>
          </div>
          {/* Company Branding */}
          <div className="footer-section">
            <div className="company-name">HealthCare Clinic</div>
            <div className="footer-nav">
              <a href="https://facebook.com">
                <FaFacebook />
              </a>
              <a href="https://twitter.com">
                <FaXTwitter />
              </a>
              <a href="https://instagram.com">
                <FaInstagram />
              </a>
            </div>
          </div>
          {/* Opening Hours */}
          <div className="footer-section">
            <div className="opening-hours">
              <FaClock /> Mon - Sun: 8:00 AM - 5:30 PM
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default EligibilityPage;
