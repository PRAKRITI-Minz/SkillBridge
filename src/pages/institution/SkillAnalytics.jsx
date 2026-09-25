import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function SkillAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkillAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          "http://localhost:5000/api/dashboard/institution/skills",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to fetch skill analytics."
          );
        }

        setData(result);
      } catch (err) {
        console.error("Skill analytics error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSkillAnalytics();
  }, []);

  const skills = data?.skills || [];

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">

        {/* HEADER */}
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              SKILL ANALYTICS
            </p>

            <h1>Skill Analytics</h1>

            <p>
              Track student skill development and understand
              the institution's current competency landscape.
            </p>
          </div>

          <div className="institution-profile">
            <div className="institution-avatar">I</div>

            <div>
              <strong>IIT (ISM) Dhanbad</strong>
              <span>Institution Admin</span>
            </div>
          </div>
        </header>

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {/* OVERVIEW STATS */}
        <section className="institution-stats">

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>

            <div>
              <p>Skills Tracked</p>

              <h2>
                {loading ? "..." : skills.length}
              </h2>

              <small>
                Across student profiles
              </small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>

            <div>
              <p>Students With Skills</p>

              <h2>
                {loading
                  ? "..."
                  : skills.length > 0
                  ? Math.max(...skills.map((s) => s.count))
                  : 0}
              </h2>

              <small>
                Highest tracked skill count
              </small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>

            <div>
              <p>Total Skill Records</p>

              <h2>
                {loading
                  ? "..."
                  : skills.reduce(
                      (total, skill) =>
                        total + skill.count,
                      0
                    )}
              </h2>

              <small>
                Across all students
              </small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>

            <div>
              <p>Critical Skill Gaps</p>

              <h2>
                {loading ? "..." : 0}
              </h2>

              <small>
                Based on current student data
              </small>
            </div>
          </div>

        </section>

        {/* CORE SKILLS */}
        <section className="institution-card">

          <div className="institution-card-header">
            <div>
              <p className="card-label">
                CORE COMPETENCIES
              </p>

              <h2>Institution Skill Profile</h2>
            </div>

            <button className="view-button">
              Full Skill Report →
            </button>
          </div>

          <div className="skill-progress-list">

            {loading ? (
              <p>Loading skills...</p>
            ) : skills.length === 0 ? (
              <p>
                No student skills have been added yet.
              </p>
            ) : (
              skills.slice(0, 5).map((skill) => {

                const percentage =
                  data?.totalStudents > 0
                    ? Math.round(
                        (skill.count /
                          data.totalStudents) *
                          100
                      )
                    : 0;

                return (
                  <div
                    className="skill-progress-item"
                    key={skill.name}
                  >
                    <div>
                      <span>{skill.name}</span>

                      <strong>
                        {percentage}%
                      </strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${percentage}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}

          </div>
        </section>

        {/* SKILL GAPS + TRENDING */}
        <section className="institution-grid">

          {/* SKILL GAPS */}
          <div className="institution-card">

            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  SKILL GAPS
                </p>

                <h2>Priority Skill Gaps</h2>
              </div>

              <button className="view-button">
                Analyze →
              </button>
            </div>

            <div className="gap-list">

              <div className="gap-row">
                <span>
                  Skill-gap analysis
                </span>

                <strong>
                  Available
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Student skill gaps
                </span>

                <strong>
                  Live
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Development tracking
                </span>

                <strong>
                  Active
                </strong>
              </div>

            </div>
          </div>

          {/* TRENDING */}
          <div className="institution-card">

            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  MOST COMMON
                </p>

                <h2>Top Skills</h2>
              </div>
            </div>

            <div className="gap-list">

              {skills.length === 0 ? (
                <p>No skill data available.</p>
              ) : (
                skills.slice(0, 5).map((skill) => (
                  <div
                    className="gap-row"
                    key={skill.name}
                  >
                    <span>{skill.name}</span>

                    <strong>
                      {skill.count} students
                    </strong>
                  </div>
                ))
              )}

            </div>
          </div>

        </section>

        {/* DEPARTMENT COMPARISON */}
        <section className="institution-card">

          <div className="institution-card-header">
            <div>
              <p className="card-label">
                STUDENT SKILLS
              </p>

              <h2>Skill Distribution</h2>
            </div>
          </div>

          <div className="skill-progress-list">

            {skills.slice(0, 5).map((skill) => {

              const percentage =
                data?.totalStudents > 0
                  ? Math.round(
                      (skill.count /
                        data.totalStudents) *
                        100
                    )
                  : 0;

              return (
                <div
                  className="skill-progress-item"
                  key={skill.name}
                >
                  <div>
                    <span>{skill.name}</span>

                    <strong>
                      {skill.count} students
                    </strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}

          </div>
        </section>

        {/* RECENT SKILL ACTIVITY */}
        <section className="institution-card activity-card">

          <div className="institution-card-header">
            <div>
              <p className="card-label">
                SKILL DATA
              </p>

              <h2>Skill Development Activity</h2>
            </div>
          </div>

          <div className="activity-list">

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Skill analytics connected
                </strong>

                <p>
                  Student skill profiles
                </p>
              </div>

              <small>
                Live
              </small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Skill distribution calculated
                </strong>

                <p>
                  Institution-wide analysis
                </p>
              </div>

              <small>
                Live
              </small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Student competency data available
                </strong>

                <p>
                  MongoDB student profiles
                </p>
              </div>

              <small>
                Live
              </small>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}

export default SkillAnalytics;