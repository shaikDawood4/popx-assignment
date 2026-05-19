import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit() {

    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    navigate("/profile");
  }

  return (
    <div className="mobile-container">

      <h2>Create your PopX account</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        className="input"
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone number"
        className="input"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email address"
        className="input"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="input"
        onChange={handleChange}
      />

      <input
        type="text"
        name="company"
        placeholder="Company name"
        className="input"
        onChange={handleChange}
      />

      <button
        className="btn-primary"
        style={{ marginTop: "30px" }}
        onClick={handleSubmit}
      >
        Create Account
      </button>

    </div>
  );
}

export default Register;