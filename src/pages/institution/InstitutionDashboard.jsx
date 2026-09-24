import InstitutionSidebar from "./InstitutionSidebar";
import "./InstitutionDashboard.css";

function InstitutionDashboard() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">INSTITUTION PORTAL</p>
            <h1>Institution Dashboard</h1>
            <p>
              Monitor student development, industry engagement,
              internships and placement progress.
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
              <small>+8.4% this semester</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Placement Readiness</p>
              <h2>76%</h2>
              <small>Students placement ready</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Industry Partners</p>
              <h2>86</h2>
              <small>Active collaborations</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Internship Participation</p>
              <h2>68%</h2>
              <small>Students participated</small>
            </div>
          </div>
        </section>

        {/* Analytics Overview */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">STUDENT DEVELOPMENT</p>
                <h2>Skill Development Overview</h2>
              </div>
              <button className="view-button">View Analytics →</button>
            </div>

            <div className="skill-progress-list">
              <div className="skill-progress-item">
                <div>
                  <span>Technical Skills</span>
                  <strong>82%</strong>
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

              <div className="skill-progress-item">
                <div>
                  <span>Problem Solving</span>
                  <strong>69%</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "69%" }}
                  ></div>
                </div>
              </div>

              <div className="skill-progress-item">
                <div>
                  <span>Industry Readiness</span>
                  <strong>63%</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "63%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PLACEMENT</p>
                <h2>Placement Overview</h2>
              </div>
              <button className="view-button">Details →</button>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>78%</strong>
                  <span>Placed</span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>Students Eligible</span>
                  <strong>1,240</strong>
                </div>

                <div>
                  <span>Applications</span>
                  <strong>3,860</strong>
                </div>

                <div>
                  <span>Offers Received</span>
                  <strong>968</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lower Section */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">INDUSTRY ENGAGEMENT</p>
                <h2>Industry Partnerships</h2>
              </div>
              <button className="view-button">View Partners →</button>
            </div>

            <div className="partner-list">
              <div className="partner-row">
                <div className="partner-logo">T</div>
                <div>
                  <strong>TechNova Solutions</strong>
                  <span>Internships · Placements · Projects</span>
                </div>
                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">I</div>
                <div>
                  <strong>InnovateX Labs</strong>
                  <span>Research · Mentorship · Projects</span>
                </div>
                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">D</div>
                <div>
                  <strong>DataSphere Technologies</strong>
                  <span>Training · Internships · Hiring</span>
                </div>
                <small>Active</small>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">SKILL GAPS</p>
                <h2>Top Skill Gaps</h2>
              </div>
              <button className="view-button">Analyze →</button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>System Design</span>
                <strong>42%</strong>
              </div>

              <div className="gap-row">
                <span>Cloud & DevOps</span>
                <strong>38%</strong>
              </div>

              <div className="gap-row">
                <span>Data Analytics</span>
                <strong>31%</strong>
              </div>

              <div className="gap-row">
                <span>Communication</span>
                <strong>26%</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Institution Updates</h2>
            </div>
            <button className="view-button">View Reports →</button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>
              <div>
                <strong>120 students completed skill assessment</strong>
                <p>Skill assessment activity</p>
              </div>
              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>
              <div>
                <strong>TechNova Solutions posted 12 opportunities</strong>
                <p>Industry opportunities</p>
              </div>
              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>
              <div>
                <strong>45 students enrolled in industry training</strong>
                <p>Learning & development</p>
              </div>
              <small>2 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InstitutionDashboard;