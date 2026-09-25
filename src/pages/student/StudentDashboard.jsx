import { useEffect, useState } from "react";
import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [skills, setSkills] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [userResponse, recommendationResponse, applicationResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/users/me", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),

            fetch("http://localhost:5000/api/recommendations/student", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),

            fetch("http://localhost:5000/api/applications/my", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),
          ]);

        const userData = await userResponse.json();
        const recommendationData = await recommendationResponse.json();
        const applicationData = await applicationResponse.json();

        if (userResponse.ok) {
          setUser(userData.user || userData);
          setSkills(userData.user?.skills || userData.skills || []);
        }

        if (recommendationResponse.ok) {
          setRecommendations(
            recommendationData.recommendations || []
          );
        }

        if (applicationResponse.ok) {
          setApplications(
            applicationData.applications || []
          );
        }
      } catch (error) {
        console.error("Student dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [token]);

  const getSkillPercentage = (level) => {
    switch (level) {
      case "Expert":
        return 100;
      case "Advanced":
        return 85;
      case "Intermediate":
        return 65;
      case "Beginner":
        return 35;
      default:
        return 25;
    }
  };

  const getSkillStatus = (percentage) => {
    if (percentage >= 80) return "Strong";
    if (percentage >= 60) return "Developing";
    if (percentage >= 40) return "Needs Improvement";
    return "Skill Gap";
  };

  const totalSkills = skills.length;

  const shortlisted = applications.filter(
    (application) =>
      application.status === "Shortlisted"
  ).length;

  const interviewed = applications.filter(
    (application) =>
      application.status === "Interview"
  ).length;

  const selected = applications.filter(
    (application) =>
      application.status === "Selected"
  ).length;

  const readiness =
    totalSkills > 0
      ? Math.min(100, totalSkills * 20)
      : 0;

  const topRecommendations = recommendations.slice(0, 3);

  const recentApplications = applications.slice(0, 3);

  const studentName =
    user?.name ||
    JSON.parse(localStorage.getItem("user") || "{}")?.name ||
    "Student";

  const firstName = studentName.split(" ")[0];

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <div
            style={{
              padding: "40px",
              fontSize: "18px",
            }}
          >
            Loading dashboard...
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">
          <div>
            <p className="student-eyebrow">
              STUDENT PORTAL
            </p>

            <h1>
              Welcome back, <span>{firstName}.</span>
            </h1>

            <p className="student-header-description">
              Track your skills, discover opportunities and build
              your career with SkillBridge.
            </p>
          </div>

          <div className="student-profile-mini">
            <div className="student-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{studentName}</strong>

              <span>
                {user?.department || "Student"}
                {user?.institution
                  ? ` • ${user.institution}`
                  : ""}
              </span>
            </div>
          </div>
        </header>


        {/* ================= SKILL OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-section-heading">
            <div>
              <p className="student-label">
                YOUR PROGRESS
              </p>

              <h2>
                Skill Overview
              </h2>
            </div>
          </div>


          <div className="student-stats-grid">

            <div className="student-stat-card">
              <span>PROFILE READINESS</span>

              <strong>
                {readiness}%
              </strong>

              <small>
                Based on your skills
              </small>
            </div>


            <div className="student-stat-card">
              <span>SKILLS ADDED</span>

              <strong>
                {totalSkills}
              </strong>

              <small>
                Skills in your profile
              </small>
            </div>


            <div className="student-stat-card">
              <span>APPLICATIONS</span>

              <strong>
                {applications.length}
              </strong>

              <small>
                Opportunities applied to
              </small>
            </div>


            <div className="student-stat-card">
              <span>SELECTED</span>

              <strong>
                {selected}
              </strong>

              <small>
                Successful applications
              </small>
            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL ANALYSIS
              </p>

              <h2>
                Your Skills
              </h2>
            </div>

            <button
              className="student-outline-button"
              onClick={() =>
                window.location.href = "/student/skills"
              }
            >
              Manage Skills →
            </button>

          </div>


          <div className="student-skill-grid">

            {skills.length === 0 ? (

              <div className="student-skill-card">
                <strong>
                  No skills added yet
                </strong>

                <small>
                  Add your skills to unlock personalized
                  opportunity recommendations.
                </small>
              </div>

            ) : (

              skills.slice(0, 4).map((skill, index) => {

                const percentage =
                  getSkillPercentage(skill.level);

                return (
                  <div
                    className="student-skill-card"
                    key={`${skill.name}-${index}`}
                  >

                    <div className="student-skill-top">
                      <strong>
                        {skill.name}
                      </strong>

                      <span>
                        {percentage}%
                      </span>
                    </div>

                    <div className="student-progress">
                      <div
                        className="student-progress-fill"
                        style={{
                          width: `${percentage}%`,
                        }}
                      ></div>
                    </div>

                    <small>
                      {skill.level || "Beginner"} •{" "}
                      {getSkillStatus(percentage)}
                    </small>

                  </div>
                );
              })

            )}

          </div>

        </section>


        {/* ================= RECOMMENDED OPPORTUNITIES ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PERSONALIZED FOR YOU
              </p>

              <h2>
                Recommended Opportunities
              </h2>
            </div>

            <button
              className="student-outline-button"
              onClick={() =>
                window.location.href =
                  "/student/opportunities"
              }
            >
              View All →
            </button>

          </div>


          <div className="student-opportunity-grid">

            {topRecommendations.length === 0 ? (

              <div className="student-opportunity-card">
                <div className="student-opportunity-content">

                  <span className="student-opportunity-type">
                    OPPORTUNITIES
                  </span>

                  <h3>
                    No recommendations yet
                  </h3>

                  <p>
                    Add more skills to your profile
                    to receive personalized opportunities.
                  </p>

                </div>
              </div>

            ) : (

              topRecommendations.map((item, index) => {

                const opportunity =
                  item.opportunity;

                return (
                  <div
                    className="student-opportunity-card"
                    key={opportunity._id}
                  >

                    <div className="student-card-icon">
                      {index === 0
                        ? "◇"
                        : index === 1
                        ? "◆"
                        : "▣"}
                    </div>

                    <div className="student-opportunity-content">

                      <span className="student-opportunity-type">
                        {opportunity.type?.toUpperCase()}
                      </span>

                      <h3>
                        {opportunity.title}
                      </h3>

                      <p>
                        {opportunity.organization}
                      </p>

                      <div className="student-tag-row">

                        {opportunity.skillsRequired
                          ?.slice(0, 3)
                          .map((skill, skillIndex) => (
                            <span key={skillIndex}>
                              {skill}
                            </span>
                          ))}

                      </div>

                    </div>

                    <div className="student-match">

                      <strong>
                        {item.matchPercentage}%
                      </strong>

                      <span>
                        Match
                      </span>

                    </div>

                  </div>
                );
              })

            )}

          </div>

        </section>


        {/* ================= LEARNING ================= */}

        <section className="student-section">

          <div className="student-learning-card">

            <div>

              <p className="student-label">
                RECOMMENDED LEARNING
              </p>

              <h2>
                {recommendations[0]?.missingSkills?.length
                  ? `Strengthen ${recommendations[0].missingSkills[0]} skills.`
                  : "Keep building your skill profile."}
              </h2>

              <p>

                {recommendations[0]?.missingSkills?.length
                  ? `Your top opportunity is missing ${recommendations[0].missingSkills.join(
                      ", "
                    )}. Developing these skills can improve your match.`
                  : "Add skills and explore opportunities to receive personalized learning recommendations."}

              </p>

            </div>

            <button
              className="student-primary-button"
              onClick={() =>
                window.location.href =
                  "/student/learning"
              }
            >
              View Learning Path →
            </button>

          </div>

        </section>


        {/* ================= APPLICATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>

              <p className="student-label">
                APPLICATIONS
              </p>

              <h2>
                Recent Applications
              </h2>

            </div>

            <button
              className="student-outline-button"
              onClick={() =>
                window.location.href =
                  "/student/applications"
              }
            >
              View All →
            </button>

          </div>


          <div className="student-application-list">

            {recentApplications.length === 0 ? (

              <div className="student-application-row">

                <div>
                  <strong>
                    No applications yet
                  </strong>

                  <span>
                    Explore opportunities and apply
                    to start your career journey.
                  </span>
                </div>

              </div>

            ) : (

              recentApplications.map((application) => {

                const opportunity =
                  application.opportunity || {};

                const status =
                  application.status || "Applied";

                const statusClass =
                  status === "Shortlisted"
                    ? "shortlisted"
                    : status === "Interview"
                    ? "review"
                    : status === "Selected"
                    ? "shortlisted"
                    : status === "Rejected"
                    ? "review"
                    : "applied";

                return (
                  <div
                    className="student-application-row"
                    key={application._id}
                  >

                    <div>

                      <strong>
                        {opportunity.title ||
                          "Opportunity"}
                      </strong>

                      <span>
                        {opportunity.organization ||
                          "Organization"}
                      </span>

                    </div>

                    <span
                      className={`student-status ${statusClass}`}
                    >
                      {status}
                    </span>

                  </div>
                );
              })

            )}

          </div>

        </section>

      </main>
    </div>
  );
}

export default StudentDashboard;