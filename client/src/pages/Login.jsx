import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  }

  function handleLogin() {

    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      storedUser?.email === loginData.email &&
      storedUser?.password === loginData.password
    ) {
      navigate("/profile");
    } else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div className="mobile-container">

      <h1>Signin to your PopX account</h1>

      <p>Lorem ipsum dolor sit amet.</p>

      <input
        type="email"
        name="email"
        placeholder="Enter email address"
        className="input"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter password"
        className="input"
        onChange={handleChange}
      />

      <button
        className="btn-secondary"
        style={{ marginTop: "20px" }}
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default Login;