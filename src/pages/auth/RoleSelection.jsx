import { useNavigate } from "react-router-dom";
import "../../App.css";

function RoleSelection() {
  const navigate = useNavigate();

  const roles = [
    {
      title: "Student",
      description:
        "Build your skills, discover opportunities and grow your career.",
      icon: "🎓",
      path: "/login",
    },
    {
      title: "Industry",
      description:
        "Find skilled candidates, post opportunities and collaborate.",
      icon: "▣",
      path: "/login",
    },
    {
      title: "Academia",
      description:
        "Connect with industry through research, training and mentorship.",
      icon: "♜",
      path: "/login",
    },
    {
      title: "Institution",
      description:
        "Monitor skills, internships and placement progress with analytics.",
      icon: "🏛",
      path: "/login",
    },
  ];

  return (
    <div className="role-selection-page">
      <div className="role-selection-content">

        <p className="eyebrow">WELCOME TO SKILLBRIDGE</p>

        <h1>
          Choose your <span>role.</span>
        </h1>

        <p className="role-selection-description">
          Select how you want to use SkillBridge.
        </p>

        <div className="role-selection-grid">
          {roles.map((role) => (
            <div
              className="role-selection-card"
              key={role.title}
              onClick={() =>
  navigate("/login", {
    state: { role: role.title },
  })
}
            >
              <div className="role-selection-icon">
                {role.icon}
              </div>

              <h2>{role.title}</h2>

              <p>{role.description}</p>

              <button>
                Continue →
              </button>
            </div>
          ))}
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>
    </div>
  );
}

export default RoleSelection;