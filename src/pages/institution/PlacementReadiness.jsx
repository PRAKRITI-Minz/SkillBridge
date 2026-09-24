import InstitutionSidebar from "./InstitutionSidebar";

function PlacementReadiness() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">PLACEMENT READINESS</p>
            <h1>Placement Readiness</h1>
            <p>
              Understand how prepared students are for internships,
              recruitment drives and industry opportunities.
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
            <span className="stat-icon">◆</span>
            <div>
              <p>Highly Ready</p>
              <h2>42%</h2>
              <small>Strong industry readiness</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Placement Ready</p>
              <h2>34%</h2>
              <small>Ready for recruitment</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Developing</p>
              <h2>17%</h2>
              <small>Need additional preparation</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Needs Support</p>
              <h2>7%</h2>
              <small>Require focused intervention</small>
            </div>
          </div>
        </section>

        {/* Overall Readiness */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">OVERALL READINESS</p>
                <h2>Institution Placement Readiness</h2>
              </div>

              <button className="view-button">
                Full Report →
              </button>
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
                  <span>Total Students</span>
                  <strong>2,480</strong>
                </div>

                <div>
                  <span>Placement Ready</span>
                  <strong>1,884</strong>
                </div>

                <div>
                  <span>Developing</span>
                  <strong>428</strong>
                </div>

                <div>
                  <span>Needs Support</span>
                  <strong>168</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">READINESS FACTORS</p>
                <h2>Key Factors</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Technical Skills</span>
                <strong>82%</strong>
              </div>

              <div className="gap-row">
                <span>Problem Solving</span>
                <strong>76%</strong>
              </div>

              <div className="gap-row">
                <span>Communication</span>
                <strong>74%</strong>
              </div>

              <div className="gap-row">
                <span>Interview Preparation</span>
                <strong>68%</strong>
              </div>

              <div className="gap-row">
                <span>Industry Exposure</span>
                <strong>63%</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Readiness by Department */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT READINESS</p>
              <h2>Placement Readiness by Department</h2>
            </div>

            <button className="view-button">
              Compare →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Computer Science & Engineering</span>
                <strong>88%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "88%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electronics & Communication</span>
                <strong>81%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "81%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electrical Engineering</span>
                <strong>75%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "75%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Mechanical Engineering</span>
                <strong>69%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "69%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Readiness Categories */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">STUDENT CATEGORIES</p>
                <h2>Readiness Distribution</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Highly Ready</span>
                <strong>1,041</strong>
              </div>

              <div className="gap-row">
                <span>Placement Ready</span>
                <strong>843</strong>
              </div>

              <div className="gap-row">
                <span>Developing</span>
                <strong>428</strong>
              </div>

              <div className="gap-row">
                <span>Needs Support</span>
                <strong>168</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PREPARATION AREAS</p>
                <h2>Areas Requiring Attention</h2>
              </div>

              <button className="view-button">
                View Programs →
              </button>
            </div>

            <div className="partner-list">
              <div className="partner-row">
                <div className="partner-logo">1</div>

                <div>
                  <strong>System Design</strong>
                  <span>Technical preparation</span>
                </div>

                <small>High</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">2</div>

                <div>
                  <strong>Interview Preparation</strong>
                  <span>Recruitment readiness</span>
                </div>

                <small>High</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">3</div>

                <div>
                  <strong>Communication Skills</strong>
                  <span>Professional development</span>
                </div>

                <small>Medium</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">4</div>

                <div>
                  <strong>Industry Exposure</strong>
                  <span>Practical experience</span>
                </div>

                <small>Medium</small>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Readiness Updates</h2>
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
                  86 students moved into the placement-ready category
                </strong>
                <p>Readiness improvement</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  120 students completed interview preparation
                </strong>
                <p>Placement preparation</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  64 students completed industry projects
                </strong>
                <p>Industry exposure</p>
              </div>

              <small>2 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PlacementReadiness;