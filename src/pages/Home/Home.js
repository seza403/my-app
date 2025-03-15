import React, { useState } from "react";
import "./home.css";
import { TiHome } from "react-icons/ti";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaSnapchat, FaTwitter , FaClock, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <header className="navbar">
        <div className="logo">Placeholder</div>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home"><TiHome style={{ marginRight: "6px", verticalAlign: "top" }} />Home</a>
          <a href="#about">About Us</a>
          <a href="#faq">FAQ</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="consult-btn">Book Consultation</button>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Green Clinic</h1>
          <p>
            PLACEHOLDER:: We prioritize your health and well-being. Our team of experienced
            medical professionals is here to offer top-notch care and guidance
            for you and your family. ::PLACEHOLDER
          </p>
          <Link to="/eligibility">
      <button className="hero-cta">Are you eligible?</button>
          </Link>
        </div>

        
      </section>

      {/* Footer */}
    {/* Footer */}

<footer className="footer">
  <div className="footer-container">
    {/* Social Media Icons */}
    <div className="social-icons">
      <a href="https://instagram.com"><FaInstagram /></a>
      <a href="https://snapchat.com"><FaSnapchat /></a>
      <a href="https://twitter.com"><FaTwitter /></a>
      <a href="https://facebook.com"><FaFacebook /></a>
    </div>

    {/* Navigation Links */}
    <div className="footer-links">
      <a href="#home">Home</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a href="#terms">Terms</a>
      <a href="#privacy">Privacy Policy</a>
    </div>

    {/* New Section: Contact Details */}
    <div className="footer-contact">
      <div className="contact-item">
        <FaClock /> Mon - Sun: 8:00 AM - 5:30 PM
      </div>
      <div className="contact-item">
        <FaMapMarkerAlt /> Melbourne, Australia
      </div>
      <div className="contact-item">
        <FaEnvelope /> info@futurecoders.com
      </div>
    </div>

  </div>
</footer>


    </div>
  );
}

export default HomePage;
