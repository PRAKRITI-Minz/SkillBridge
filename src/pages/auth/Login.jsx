import { useLocation, useNavigate } from "react-router-dom";
import "../../App.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role || "Student";

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary navigation.
    // Real authentication will be connected later.
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-mark">◆</div>
          <span>SkillBridge</span>
        </div>

        <p className="eyebrow">WELCOME BACK</p>

        <h1>
          Login to your <span>{role}</span> account.
        </h1>

        <p className="auth-description">
          Access your SkillBridge dashboard and continue your journey.
        </p>

        <form onSubmit={handleLogin}>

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
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Login →
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button onClick={() => navigate("/signup", {
            state: { role },
          })}>
            Create account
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

export default Login;