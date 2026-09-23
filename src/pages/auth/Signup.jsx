import { useLocation, useNavigate } from "react-router-dom";
import "../../App.css";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role || "Student";

  const handleSignup = (e) => {
    e.preventDefault();

    // Temporary navigation.
    // Real account creation will be connected to the backend later.
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-mark">◆</div>
          <span>SkillBridge</span>
        </div>

        <p className="eyebrow">CREATE YOUR ACCOUNT</p>

        <h1>
          Join as a <span>{role}</span>.
        </h1>

        <p className="auth-description">
          Create your SkillBridge account and start connecting with the
          right opportunities.
        </p>

        <form onSubmit={handleSignup}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Create Account →
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button
            onClick={() =>
              navigate("/login", {
                state: { role },
              })
            }
          >
            Login
          </button>
        </p>

        <button
          className="back-button"
          onClick={() => navigate("/role-selection")}
        >
          ← Change role
        </button>

      </div>

    </div>
  );
}

export default Signup;