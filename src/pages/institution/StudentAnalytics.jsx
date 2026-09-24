import InstitutionSidebar from "./InstitutionSidebar";

function StudentAnalytics() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">STUDENT ANALYTICS</p>
            <h1>Student Analytics</h1>
            <p>
              Monitor student participation, performance and skill
              development across the institution.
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
            <span className="stat-icon">◯</span>
            <div>
              <p>Total Students</p>
              <h2>2,480</h2>
              <small>Across all departments</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Active Profiles</p>
              <h2>2,186</h2>
              <small>88% profile completion</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Assessments Completed</p>
              <h2>1,924</h2>
              <small>78% participation</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Industry Ready</p>
              <h2>1,884</h2>
              <small>76% of students</small>
            </div>
          </div>
        </section>

        {/* Department Overview */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT OVERVIEW</p>
              <h2>Student Distribution</h2>
            </div>

            <button className="view-button">
              View Full Report →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Computer Science & Engineering</span>
                <strong>620 students</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electronics & Communication</span>
                <strong>480 students</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "63%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electrical Engineering</span>
                <strong>410 students</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "55%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Mechanical Engineering</span>
                <strong>370 students</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "49%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Other Departments</span>
                <strong>600 students</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "79%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Engagement + Performance */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">STUDENT ENGAGEMENT</p>
                <h2>Platform Activity</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Profile Completion</span>
                <strong>88%</strong>
              </div>

              <div className="gap-row">
                <span>Skill Assessments</span>
                <strong>78%</strong>
              </div>

              <div className="gap-row">
                <span>Learning Programs</span>
                <strong>71%</strong>
              </div>

              <div className="gap-row">
                <span>Opportunity Applications</span>
                <strong>64%</strong>
              </div>

              <div className="gap-row">
                <span>Digital Portfolios</span>
                <strong>59%</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PERFORMANCE</p>
                <h2>Student Readiness</h2>
              </div>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>76%</strong>
                  <span>Ready</span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>Industry Ready</span>
                  <strong>1,884</strong>
                </div>

                <div>
                  <span>Developing</span>
                  <strong>428</strong>
                </div>

                <div>
                  <span>Needs Assessment</span>
                  <strong>168</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Student Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Student Activity</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>120 students completed skill assessments</strong>
                <p>Assessment activity</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>86 students updated their portfolios</strong>
                <p>Digital portfolio activity</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>145 students joined learning programs</strong>
                <p>Learning activity</p>
              </div>

              <small>2 days ago</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>64 students applied for industry opportunities</strong>
                <p>Career activity</p>
              </div>

              <small>3 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default StudentAnalytics;