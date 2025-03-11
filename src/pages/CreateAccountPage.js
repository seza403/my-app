import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function CreateAccountPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth", formData);
      console.log(res.data);
      navigate("/"); // Redirect after success
    } catch (err) {
      console.error(err.response.data);
      alert(err.response.data.msg);
    }
  };

  return (
    <div className="create-account-section">
      <div className="create-account-content">
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}/>
          <input type="email" placeholder="Email" required 
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}/>
          <input type="password" placeholder="Password" required
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}/>
          <button type="submit">Create Account</button>
        </form>
        <Link to="/">Go Back Home</Link>
      </div>
    </div>
  );
}

export default CreateAccountPage;
