import { NavLink, useNavigate } from "react-router-dom";

function StudentSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside className="student-sidebar">

      {/* LOGO */}
      <div className="student-logo">
        <div className="student-logo-mark">◆</div>
        <span>SkillBridge</span>
      </div>

      {/* ROLE */}
      <div className="student-role">
        STUDENT PORTAL
      </div>

      {/* NAVIGATION */}
      <nav className="student-nav">

        <NavLink
          to="/student/dashboard"
          end
          className="student-nav-link"
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/student/profile"
          className="student-nav-link"
        >
          <span>◯</span>
          My Profile
        </NavLink>

        <NavLink
          to="/student/skills"
          className="student-nav-link"
        >
          <span>◇</span>
          Skills & Assessment
        </NavLink>

        <NavLink
          to="/student/career"
          className="student-nav-link"
        >
          <span>◆</span>
          Career Path
        </NavLink>

        <NavLink
          to="/student/opportunities"
          className="student-nav-link"
        >
          <span>▤</span>
          Opportunities
        </NavLink>

        <NavLink
          to="/student/learning"
          className="student-nav-link"
        >
          <span>◈</span>
          Learning
        </NavLink>

        <NavLink
          to="/student/applications"
          className="student-nav-link"
        >
          <span>♢</span>
          Applications
        </NavLink>

        <NavLink
          to="/student/portfolio"
          className="student-nav-link"
        >
          <span>◇</span>
          Digital Portfolio
        </NavLink>

        <NavLink
          to="/student/mentorship"
          className="student-nav-link"
        >
          <span>↗</span>
          Mentorship
        </NavLink>

      </nav>

      {/* LOGOUT */}
      <button
        type="button"
        className="student-logout"
        onClick={handleLogout}
      >
        ← Logout
      </button>

    </aside>
  );
}

export default StudentSidebar;