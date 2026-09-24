import { NavLink, useNavigate } from "react-router-dom";

function IndustrySidebar() {
  const navigate = useNavigate();

  return (
    <aside className="industry-sidebar">
      <div className="industry-logo">
        <div className="industry-logo-mark">◆</div>
        <span>SkillBridge</span>
      </div>

      <div className="industry-role">
        INDUSTRY PORTAL
      </div>

      <nav className="industry-nav">
        <NavLink
          to="/industry/dashboard"
          end
          className="industry-nav-link"
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/industry/profile"
          className="industry-nav-link"
        >
          <span>◯</span>
          Company Profile
        </NavLink>

        <NavLink
          to="/industry/opportunities"
          className="industry-nav-link"
        >
          <span>◇</span>
          Opportunities
        </NavLink>

        <NavLink
          to="/industry/manage-opportunities"
          className="industry-nav-link"
        >
          <span>◆</span>
          Manage Opportunities
        </NavLink>

        <NavLink
          to="/industry/applications"
          className="industry-nav-link"
        >
          <span>▤</span>
          Applications
        </NavLink>

        <NavLink
          to="/industry/candidates"
          className="industry-nav-link"
        >
          <span>◈</span>
          Candidate Matching
        </NavLink>

        <NavLink
          to="/industry/talent-pool"
          className="industry-nav-link"
        >
          <span>♢</span>
          Talent Pool
        </NavLink>

        <NavLink
          to="/industry/learning"
          className="industry-nav-link"
        >
          <span>◇</span>
          Learning Programs
        </NavLink>

        <NavLink
          to="/industry/challenges"
          className="industry-nav-link"
        >
          <span>◆</span>
          Industry Challenges
        </NavLink>

        <NavLink
          to="/industry/settings"
          className="industry-nav-link"
        >
          <span>⚙</span>
          Settings
        </NavLink>
      </nav>

      <button
        type="button"
        className="industry-logout"
        onClick={() => navigate("/")}
      >
        ← Logout
      </button>
    </aside>
  );
}

export default IndustrySidebar;