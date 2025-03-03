// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import EligibilityPage from "./pages/EligibilityPage";
import EligibleSuccessPage from "./pages/EligibleSuccessPage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/eligibility" element={<EligibilityPage />} />
          <Route path="/eligible-success" element={<EligibleSuccessPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
