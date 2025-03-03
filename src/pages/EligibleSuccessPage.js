// EligibleSuccessPage.js
import React from "react";
import { Link } from "react-router-dom";

function EligibleSuccessPage() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Congratulations!</h1>
      <p>You have successfully passed the eligibility check.</p>
      <Link to="/">Return to Home</Link>
    </div>
  );
}

export default EligibleSuccessPage;
