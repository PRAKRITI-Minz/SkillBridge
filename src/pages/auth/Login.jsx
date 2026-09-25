import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../App.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role || "Student";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save basic user information
      localStorage.setItem("user", JSON.stringify(data.user));

      // Use the role returned by the backend
      navigate(`/${data.user.role.toLowerCase()}/dashboard`);

    } catch (err) {
      console.error("Login error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login →"}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button
            onClick={() =>
              navigate("/signup", {
                state: { role },
              })
            }
          >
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