// CreateAccountPage.js
import React from "react";
import { Link } from "react-router-dom";

function CreateAccountPage() {
  return (
    <div className="eligibility-section">
      <div className="eligibility-content fade-in">
        <h1>Create Your Account</h1>
        <p className="eligibility-question">
          Fill in your details to create your account.
        </p>
        {/* Placeholder Form Example */}
        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <button className="eligibility-btn yes">Create Account</button>
        </form>
        <Link to="/" className="eligibility-btn home">Go Back Home</Link>
      </div>
    </div>
  );
}

export default CreateAccountPage;
