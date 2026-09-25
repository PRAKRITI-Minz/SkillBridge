import { NavLink, useNavigate } from "react-router-dom";

function AcademiaSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="academia-sidebar">

      {/* Logo */}
      <div className="academia-logo">
        <div className="academia-logo-mark">◆</div>
        <span>SkillBridge</span>
      </div>

      {/* Portal Label */}
      <div className="academia-role">
        ACADEMIA PORTAL
      </div>

      {/* Navigation */}
      <nav className="academia-nav">

        <NavLink
          to="/academia/dashboard"
          end
          className="academia-nav-link"
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/academia/profile"
          className="academia-nav-link"
        >
          <span>◯</span>
          My Profile
        </NavLink>

        <NavLink
          to="/academia/faculty-opportunities"
          className="academia-nav-link"
        >
          <span>◇</span>
          Faculty Opportunities
        </NavLink>

        <NavLink
          to="/academia/industrial-training"
          className="academia-nav-link"
        >
          <span>◆</span>
          Industrial Training
        </NavLink>

        <NavLink
          to="/academia/fdp-training"
          className="academia-nav-link"
        >
          <span>▤</span>
          FDP & Training
        </NavLink>

        <NavLink
          to="/academia/research"
          className="academia-nav-link"
        >
          <span>◈</span>
          Research Projects
        </NavLink>

        <NavLink
          to="/academia/consultancy"
          className="academia-nav-link"
        >
          <span>♢</span>
          Consultancy
        </NavLink>

        <NavLink
          to="/academia/mentorship"
          className="academia-nav-link"
        >
          <span>◇</span>
          Mentorship
        </NavLink>

        <NavLink
          to="/academia/collaboration"
          className="academia-nav-link"
        >
          <span>↗</span>
          Collaboration
        </NavLink>

      </nav>

      {/* Logout */}
<button
  type="button"
  className="academia-logout"
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }}
>
  ← Logout
</button>
    </aside>
  );
}

export default AcademiaSidebar;