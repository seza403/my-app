import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("account-details");

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        console.error("No token found");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { "x-auth-token": token }
        });
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user:", err.response ? err.response.data : err);
      }
    };

    fetchUser();
  }, []);

  // Content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case "account-details":
        return <p>Here are your account details.</p>;
      case "book-appointment":
        return <p>Book an appointment through our system.</p>;
      case "medical-profile":
        return <p>Your medical profile overview.</p>;
      case "medical-history-1":
        return <p>Medical History Form 1 details.</p>;
      case "medical-history-2":
        return <p>Medical History Form 2 details.</p>;
      case "medical-history-3":
        return <p>Medical History Form 3 details.</p>;
      case "patient-consent":
        return <p>View or update your patient consent details.</p>;
      default:
        return <p>Select a section to view more details.</p>;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2>Welcome, {user ? user.name : "Loading"}!</h2>
        <nav>
          <button onClick={() => setActiveTab("account-details")} className={activeTab === "account-details" ? "active" : ""}>Account Details</button>
          <button onClick={() => setActiveTab("book-appointment")} className={activeTab === "book-appointment" ? "active" : ""}>Book Appointment</button>
          <button onClick={() => setActiveTab("medical-profile")} className={activeTab === "medical-profile" ? "active" : ""}>Medical Profile</button>
          <button onClick={() => setActiveTab("medical-history-1")} className={activeTab === "medical-history-1" ? "active" : ""}>Medical History Form 1</button>
          <button onClick={() => setActiveTab("medical-history-2")} className={activeTab === "medical-history-2" ? "active" : ""}>Medical History Form 2</button>
          <button onClick={() => setActiveTab("medical-history-3")} className={activeTab === "medical-history-3" ? "active" : ""}>Medical History Form 3</button>
          <button onClick={() => setActiveTab("patient-consent")} className={activeTab === "patient-consent" ? "active" : ""}>Patient Consent</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <h1>{activeTab.replace("-", " ")}</h1>
        <div className="dashboard-content">{renderContent()}</div>
      </main>
    </div>
  );
}

export default Dashboard;
