import { NavLink, useNavigate } from "react-router-dom";

function InstitutionSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="institution-sidebar">
      <div className="institution-logo">
        <div className="institution-logo-mark">◆</div>
        <span>SkillBridge</span>
      </div>

      <div className="institution-role">
        INSTITUTION PORTAL
      </div>

      <nav className="institution-nav">
        <NavLink
          to="/institution/dashboard"
          end
          className="institution-nav-link"
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/institution/students"
          className="institution-nav-link"
        >
          <span>◯</span>
          Student Analytics
        </NavLink>

        <NavLink
          to="/institution/skills"
          className="institution-nav-link"
        >
          <span>◇</span>
          Skill Analytics
        </NavLink>

        <NavLink
          to="/institution/placements"
          className="institution-nav-link"
        >
          <span>◆</span>
          Placement Analytics
        </NavLink>

        <NavLink
          to="/institution/internships"
          className="institution-nav-link"
        >
          <span>▤</span>
          Internship Analytics
        </NavLink>

        <NavLink
          to="/institution/partners"
          className="institution-nav-link"
        >
          <span>◈</span>
          Industry Partners
        </NavLink>

        <NavLink
          to="/institution/skill-gaps"
          className="institution-nav-link"
        >
          <span>♢</span>
          Skill Gap Analysis
        </NavLink>

        <NavLink
          to="/institution/readiness"
          className="institution-nav-link"
        >
          <span>◇</span>
          Placement Readiness
        </NavLink>

        <NavLink
          to="/institution/reports"
          className="institution-nav-link"
        >
          <span>↗</span>
          Reports
        </NavLink>
      </nav>

      <button
  type="button"
  className="institution-logout"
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

export default InstitutionSidebar;