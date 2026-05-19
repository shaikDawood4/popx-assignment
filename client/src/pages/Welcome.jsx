import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div style={{ marginTop: "420px" }}>
        <h1>Welcome to PopX</h1>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <button
          className="btn-primary"
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <br />
        <br />

        <button
          className="btn-secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;