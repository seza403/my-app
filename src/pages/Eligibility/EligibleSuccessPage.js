// EligibleSuccessPage.js
import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import "./EligibleSuccessPage.css";

function EligibleSuccessPage() {
  return (
    <div className="eligibility-section">
      <div className="eligibility-content fade-in">
        <h1>Congratulations!</h1>
        <p className="eligibility-question">
          You're eligible for our medical services. To get started, create an account with us.
        </p>
        <Link to="/create-account">
          <button className="eligibility-btn yes">Create an Account</button>
        </Link>
      </div>
    </div>
  );
}

export default EligibleSuccessPage;
