import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function IndustryDashboard() {
  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">INDUSTRY PORTAL</p>
            <h1>Industry Dashboard</h1>
            <p>
              Connect with skilled talent, manage opportunities and build
              meaningful academia-industry collaborations.
            </p>
          </div>

          <div className="industry-profile">
            <div className="industry-avatar">T</div>
            <div>
              <strong>TechNova Solutions</strong>
              <span>Industry Admin</span>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">▤</span>
            <div>
              <p>Active Opportunities</p>
              <h2>42</h2>
              <small>Internships & jobs</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Total Applications</p>
              <h2>386</h2>
              <small>Across all opportunities</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Shortlisted Candidates</p>
              <h2>84</h2>
              <small>Currently shortlisted</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Industry Collaborations</p>
              <h2>18</h2>
              <small>Active collaborations</small>
            </div>
          </div>
        </section>

        {/* Recruitment Overview */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">RECRUITMENT</p>
                <h2>Hiring Overview</h2>
              </div>

              <button className="industry-view-button">
                View Applications →
              </button>
            </div>

            <div className="industry-progress-list">
              <div className="industry-progress-item">
                <div>
                  <span>Applications Received</span>
                  <strong>386</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "92%" }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>Shortlisted</span>
                  <strong>84</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "64%" }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>Interviewed</span>
                  <strong>52</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "46%" }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>Selected</span>
                  <strong>24</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">TALENT</p>
                <h2>Candidate Pipeline</h2>
              </div>

              <button className="industry-view-button">
                Find Candidates →
              </button>
            </div>

            <div className="industry-pipeline">
              <div>
                <span className="pipeline-number">184</span>
                <span className="pipeline-label">Matching Profiles</span>
              </div>

              <div>
                <span className="pipeline-number">84</span>
                <span className="pipeline-label">Shortlisted</span>
              </div>

              <div>
                <span className="pipeline-number">38</span>
                <span className="pipeline-label">Interviews</span>
              </div>

              <div>
                <span className="pipeline-number">24</span>
                <span className="pipeline-label">Selected</span>
              </div>
            </div>
          </div>
        </section>

        {/* Opportunities */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">OPPORTUNITIES</p>
              <h2>Active Opportunities</h2>
            </div>

            <button className="industry-view-button">
              Manage All →
            </button>
          </div>

          <div className="industry-opportunity-list">
            <div className="industry-opportunity-row">
              <div className="industry-opportunity-icon">R</div>

              <div>
                <strong>Software Development Intern</strong>
                <span>6 Months · Hybrid · 12 Positions</span>
              </div>

              <small>126 Applications</small>
            </div>

            <div className="industry-opportunity-row">
              <div className="industry-opportunity-icon">D</div>

              <div>
                <strong>Data Analytics Intern</strong>
                <span>3 Months · Remote · 8 Positions</span>
              </div>

              <small>84 Applications</small>
            </div>

            <div className="industry-opportunity-row">
              <div className="industry-opportunity-icon">F</div>

              <div>
                <strong>Frontend Developer</strong>
                <span>Full-time · On-site · 5 Positions</span>
              </div>

              <small>72 Applications</small>
            </div>

            <div className="industry-opportunity-row">
              <div className="industry-opportunity-icon">C</div>

              <div>
                <strong>Cloud Engineering Intern</strong>
                <span>4 Months · Hybrid · 6 Positions</span>
              </div>

              <small>56 Applications</small>
            </div>
          </div>
        </section>

        {/* Skill Demand + Collaboration */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">SKILL DEMAND</p>
                <h2>Top Skills in Demand</h2>
              </div>

              <button className="industry-view-button">
                Candidate Search →
              </button>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>React.js</span>
                <strong>92%</strong>
              </div>

              <div>
                <span>Node.js</span>
                <strong>86%</strong>
              </div>

              <div>
                <span>Data Structures & Algorithms</span>
                <strong>82%</strong>
              </div>

              <div>
                <span>SQL</span>
                <strong>76%</strong>
              </div>

              <div>
                <span>Cloud Computing</span>
                <strong>68%</strong>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">COLLABORATION</p>
                <h2>Academia Engagement</h2>
              </div>

              <button className="industry-view-button">
                Explore →
              </button>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Live Projects</span>
                <strong>08</strong>
              </div>

              <div>
                <span>Mentorship Programs</span>
                <strong>04</strong>
              </div>

              <div>
                <span>Workshops</span>
                <strong>06</strong>
              </div>

              <div>
                <span>Research Projects</span>
                <strong>03</strong>
              </div>

              <div>
                <span>Innovation Challenges</span>
                <strong>05</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="industry-card industry-activity-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">RECENT ACTIVITY</p>
              <h2>Industry Updates</h2>
            </div>

            <button className="industry-view-button">
              View All →
            </button>
          </div>

          <div className="industry-activity-list">
            <div className="industry-activity-row">
              <span className="industry-activity-dot"></span>

              <div>
                <strong>
                  24 candidates were shortlisted for technical interviews
                </strong>
                <p>Recruitment activity</p>
              </div>

              <small>Today</small>
            </div>

            <div className="industry-activity-row">
              <span className="industry-activity-dot"></span>

              <div>
                <strong>
                  Software Development Intern received 42 new applications
                </strong>
                <p>Opportunity activity</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="industry-activity-row">
              <span className="industry-activity-dot"></span>

              <div>
                <strong>
                  New live project collaboration started with academia
                </strong>
                <p>Academia-industry collaboration</p>
              </div>

              <small>2 days ago</small>
            </div>

            <div className="industry-activity-row">
              <span className="industry-activity-dot"></span>

              <div>
                <strong>
                  18 new student profiles matched your hiring requirements
                </strong>
                <p>Candidate matching</p>
              </div>

              <small>3 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default IndustryDashboard;