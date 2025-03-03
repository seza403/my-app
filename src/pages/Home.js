import React, { useState } from "react";
import "./home.css";
import { TiHome } from "react-icons/ti";
import { FaFacebook, FaInstagram, FaPhone, FaClock } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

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
          <h1>Welcome to Placeholder Name</h1>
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
    {/* Contact Information */}
    <div className="footer-section">
      <div className="contact-item"><FaPhone /> +61 000 000 000</div>
      <div className="contact-item"><MdEmail /> info@placeholder.com.au</div>
      <div className="contact-item"><FaLocationDot /> Melbourne, Australia</div>
    </div>

    {/* Company Branding */}
    <div className="footer-section">
        <div className="company-name">Placeholder Name</div>
      <div className="footer-nav">
        <a href="https://facebook.com"><FaFacebook /></a>
        <a href="https://twitter.com"><FaXTwitter /></a>
        <a href="https://instagram.com"><FaInstagram /></a>
      </div>
    </div>

    {/* Opening Hours */}
    <div className="footer-section">
      <div className="opening-hours"><FaClock /> Mon - Sun: 8:00 AM - 5:30 PM</div>
    </div>
  </div>
</footer>

    </div>
  );
}

export default HomePage;
