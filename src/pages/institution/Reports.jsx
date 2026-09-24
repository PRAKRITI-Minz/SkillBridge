import InstitutionSidebar from "./InstitutionSidebar";

function Reports() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">INSTITUTION REPORTS</p>
            <h1>Reports & Insights</h1>
            <p>
              Access institution-wide reports covering students, skills,
              internships, placements and industry engagement.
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

        {/* Report Overview */}
        <section className="institution-stats">
          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Student Reports</p>
              <h2>12</h2>
              <small>Available reports</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Skill Reports</p>
              <h2>08</h2>
              <small>Skill analytics reports</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Placement Reports</p>
              <h2>06</h2>
              <small>Placement insights</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Industry Reports</p>
              <h2>09</h2>
              <small>Partner insights</small>
            </div>
          </div>
        </section>

        {/* Available Reports */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">AVAILABLE REPORTS</p>
              <h2>Institution Reports</h2>
            </div>

            <button className="view-button">
              Generate Report →
            </button>
          </div>

          <div className="partner-list">
            <div className="partner-row">
              <div className="partner-logo">S</div>

              <div>
                <strong>Student Development Report</strong>
                <span>
                  Student participation, profiles and development
                </span>
              </div>

              <button className="view-button">View</button>
            </div>

            <div className="partner-row">
              <div className="partner-logo">K</div>

              <div>
                <strong>Skill Gap Report</strong>
                <span>
                  Industry skill requirements and student competency gaps
                </span>
              </div>

              <button className="view-button">View</button>
            </div>

            <div className="partner-row">
              <div className="partner-logo">P</div>

              <div>
                <strong>Placement Performance Report</strong>
                <span>
                  Placement rates, offers, applications and recruiters
                </span>
              </div>

              <button className="view-button">View</button>
            </div>

            <div className="partner-row">
              <div className="partner-logo">I</div>

              <div>
                <strong>Internship Participation Report</strong>
                <span>
                  Internship applications, participation and completion
                </span>
              </div>

              <button className="view-button">View</button>
            </div>

            <div className="partner-row">
              <div className="partner-logo">N</div>

              <div>
                <strong>Industry Engagement Report</strong>
                <span>
                  Industry partners, collaborations and opportunities
                </span>
              </div>

              <button className="view-button">View</button>
            </div>
          </div>
        </section>

        {/* Quick Insights */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">KEY INSIGHTS</p>
                <h2>Institution Snapshot</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Student Profile Completion</span>
                <strong>88%</strong>
              </div>

              <div className="gap-row">
                <span>Average Skill Score</span>
                <strong>72%</strong>
              </div>

              <div className="gap-row">
                <span>Internship Participation</span>
                <strong>68%</strong>
              </div>

              <div className="gap-row">
                <span>Placement Readiness</span>
                <strong>76%</strong>
              </div>

              <div className="gap-row">
                <span>Placement Rate</span>
                <strong>78%</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">INDUSTRY ALIGNMENT</p>
                <h2>Collaboration Snapshot</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Industry Partners</span>
                <strong>86</strong>
              </div>

              <div className="gap-row">
                <span>Active Collaborations</span>
                <strong>64</strong>
              </div>

              <div className="gap-row">
                <span>Open Opportunities</span>
                <strong>184</strong>
              </div>

              <div className="gap-row">
                <span>Industry Programs</span>
                <strong>42</strong>
              </div>

              <div className="gap-row">
                <span>Live Projects</span>
                <strong>26</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Reports */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENTLY GENERATED</p>
              <h2>Recent Reports</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>Placement Performance Report</strong>
                <p>Generated for current academic year</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>Skill Gap Analysis Report</strong>
                <p>Industry alignment analysis</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>Internship Participation Report</strong>
                <p>Student internship analytics</p>
              </div>

              <small>3 days ago</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>Industry Engagement Report</strong>
                <p>Partner and collaboration analytics</p>
              </div>

              <small>5 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Reports;