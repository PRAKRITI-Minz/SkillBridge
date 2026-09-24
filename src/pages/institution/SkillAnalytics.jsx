import InstitutionSidebar from "./InstitutionSidebar";

function SkillAnalytics() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">SKILL ANALYTICS</p>
            <h1>Skill Analytics</h1>
            <p>
              Track student skill development and understand the institution's
              current competency landscape.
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

        {/* Overview Stats */}
        <section className="institution-stats">
          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Skills Tracked</p>
              <h2>42</h2>
              <small>Across student profiles</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Average Skill Score</p>
              <h2>72%</h2>
              <small>Across all students</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Skills Improved</p>
              <h2>18</h2>
              <small>This academic year</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Critical Skill Gaps</p>
              <h2>08</h2>
              <small>Require attention</small>
            </div>
          </div>
        </section>

        {/* Core Skills */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">CORE COMPETENCIES</p>
              <h2>Institution Skill Profile</h2>
            </div>

            <button className="view-button">
              Full Skill Report →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Programming & Development</span>
                <strong>84%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "84%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Data Structures & Algorithms</span>
                <strong>78%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Database & Data Management</span>
                <strong>73%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "73%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Cloud & DevOps</span>
                <strong>61%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "61%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Communication</span>
                <strong>74%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "74%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Skill Gaps + Trending Skills */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">SKILL GAPS</p>
                <h2>Priority Skill Gaps</h2>
              </div>

              <button className="view-button">
                Analyze →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>System Design</span>
                <strong>42% gap</strong>
              </div>

              <div className="gap-row">
                <span>Cloud & DevOps</span>
                <strong>38% gap</strong>
              </div>

              <div className="gap-row">
                <span>Data Analytics</span>
                <strong>31% gap</strong>
              </div>

              <div className="gap-row">
                <span>AI & Machine Learning</span>
                <strong>29% gap</strong>
              </div>

              <div className="gap-row">
                <span>Professional Communication</span>
                <strong>26% gap</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">EMERGING SKILLS</p>
                <h2>Trending Skills</h2>
              </div>

              <button className="view-button">
                View Trends →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Generative AI</span>
                <strong>+34%</strong>
              </div>

              <div className="gap-row">
                <span>Cloud Computing</span>
                <strong>+27%</strong>
              </div>

              <div className="gap-row">
                <span>Data Analytics</span>
                <strong>+23%</strong>
              </div>

              <div className="gap-row">
                <span>Cybersecurity</span>
                <strong>+19%</strong>
              </div>

              <div className="gap-row">
                <span>DevOps</span>
                <strong>+16%</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Department Comparison */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT COMPARISON</p>
              <h2>Average Skill Scores</h2>
            </div>

            <button className="view-button">
              Compare Departments →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Computer Science & Engineering</span>
                <strong>86%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "86%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electronics & Communication</span>
                <strong>78%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electrical Engineering</span>
                <strong>72%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "72%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Mechanical Engineering</span>
                <strong>68%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "68%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Skill Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Skill Development Activity</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  120 students completed technical skill assessments
                </strong>
                <p>Programming & development</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  86 students completed cloud learning programs
                </strong>
                <p>Cloud & DevOps</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  64 students improved their communication score
                </strong>
                <p>Professional skills</p>
              </div>

              <small>2 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SkillAnalytics;