import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaCalendarAlt,
  FaFileMedical,
  FaHistory,
  FaClipboardCheck
} from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("account-details");
  const [medicalHistory, setMedicalHistory] = useState({
    conditions: [],
    symptoms: "",
    frequency: "Daily",
    injuryRelated: "",
    severity: 0,
  });

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { "x-auth-token": token },
        });
        setUser(res.data);

        // Pre-fill form if user has medical history
        if (res.data.medicalHistory) {
          setMedicalHistory(res.data.medicalHistory);
        }
      } catch (err) {
        console.error("Error fetching user:", err.response ? err.response.data : err);
      }
    };
    fetchUser();
  }, []);

  // Handle input changes
  const handleMedicalHistoryChange = (e) => {
    setMedicalHistory({ ...medicalHistory, [e.target.name]: e.target.value });
  };

  // Handle conditions checkbox selection
  const handleConditionChange = (e) => {
    const { value, checked } = e.target;
    setMedicalHistory((prevState) => ({
      ...prevState,
      conditions: checked
        ? [...prevState.conditions, value]
        : prevState.conditions.filter((c) => c !== value),
    }));
  };

  // Save Medical History to Database
  const saveMedicalHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("No authentication token found.");
        return;
      }
      const res = await axios.put(
        "http://localhost:5000/api/users/medical-history",
        medicalHistory,
        { headers: { "x-auth-token": token } }
      );
      alert("Medical History Updated Successfully!");
      setUser(res.data);
    } catch (err) {
      console.error("Error updating medical history:", err.response ? err.response.data : err);
      alert("Failed to update medical history.");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "account-details":
        return <p>Here are your account details.</p>;
      case "medical-history-1":
        return (
          <div className="medical-history-form">
            <h2>Medical History Form-1</h2>
            <p className="note">
              Please note: This information cannot be edited after submission.
              If changes are needed, discuss with your doctor.
            </p>

            <label>Medical Conditions:</label>
            <div className="checkbox-group">
              {[
                "Anxiety",
                "Autism Spectrum Disorder",
                "BPD",
                "Chemotherapy-Induced Nausea",
                "C-PTSD",
                "Epilepsy",
                "IBD",
                "Migraines",
                "Parkinson’s Disease",
                "Spasticity",
                "Arthritis",
                "Bipolar",
                "Cancer",
                "Chronic Pain",
                "Depression",
                "Fibromyalgia",
                "Insomnia",
                "MS",
                "PTSD",
                "Other"
              ].map((condition) => (
                <label key={condition} className="checkbox-label">
                  <input
                    type="checkbox"
                    value={condition}
                    checked={medicalHistory.conditions.includes(condition)}
                    onChange={handleConditionChange}
                  />
                  {condition}
                </label>
              ))}
            </div>

            <label>Describe your symptoms:</label>
            <textarea
              name="symptoms"
              value={medicalHistory.symptoms}
              onChange={handleMedicalHistoryChange}
              placeholder="Describe your symptoms here..."
            />

            <label>How often do you experience these symptoms?</label>
            <select
              name="frequency"
              value={medicalHistory.frequency}
              onChange={handleMedicalHistoryChange}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>

            <label>Did any injury or incident result in any of these conditions?</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="injuryRelated"
                  value="Yes"
                  checked={medicalHistory.injuryRelated === "Yes"}
                  onChange={handleMedicalHistoryChange}
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="injuryRelated"
                  value="No"
                  checked={medicalHistory.injuryRelated === "No"}
                  onChange={handleMedicalHistoryChange}
                />
                No
              </label>
            </div>

            <label>How would you rate the severity of your symptoms (0-10)?</label>
            <input
              type="range"
              name="severity"
              min="0"
              max="10"
              value={medicalHistory.severity}
              onChange={handleMedicalHistoryChange}
            />
            <p>Severity: {medicalHistory.severity}</p>

            <button className="save-btn" onClick={saveMedicalHistory}>
              Save & Continue
            </button>
          </div>
        );
      default:
        return <p>Select a section to view more details.</p>;
    }
  };

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h2>Welcome, {user ? user.name : "Loading"}!</h2>
        </div>
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab("account-details")} className={activeTab === "account-details" ? "active" : ""}>
            <FaUser className="icon" /> Account Details
          </button>
          <button onClick={() => setActiveTab("medical-history-1")} className={activeTab === "medical-history-1" ? "active" : ""}>
            <FaHistory className="icon" /> Medical History-1
          </button>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1>{activeTab.replace("-", " ")}</h1>
        </div>
        <div className="dashboard-content">{renderContent()}</div>
      </main>
    </div>
  );
}

export default Dashboard;
