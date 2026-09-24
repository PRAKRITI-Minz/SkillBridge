import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function AcademiaDashboard() {
  return (
    <div className="academia-page">

      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">
              ACADEMIA PORTAL
            </p>

            <h1>
              Welcome back, <span>Dr. Sharma</span>
            </h1>

            <p className="academia-header-text">
              Manage faculty opportunities, industry collaborations,
              research and professional development.
            </p>
          </div>

          <div className="academia-profile">
            <div className="academia-avatar">
              DS
            </div>

            <div>
              <strong>Dr. Sharma</strong>
              <span>Faculty Member</span>
            </div>
          </div>
        </header>


        {/* Stats */}
        <section className="academia-stats">

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◇</div>

            <div>
              <span>Active Opportunities</span>
              <strong>18</strong>
              <small>+4 this month</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>

            <div>
              <span>Industry Collaborations</span>
              <strong>12</strong>
              <small>3 new partnerships</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>

            <div>
              <span>Research Projects</span>
              <strong>08</strong>
              <small>2 ongoing projects</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">♢</div>

            <div>
              <span>Faculty Programs</span>
              <strong>06</strong>
              <small>4 upcoming</small>
            </div>
          </div>

        </section>


        {/* Main Grid */}
        <section className="academia-dashboard-grid">

          {/* Faculty Opportunities */}
          <div className="academia-card academia-opportunities-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  OPPORTUNITIES
                </p>

                <h2>Faculty Opportunities</h2>
              </div>

              <button className="academia-text-button">
                View all →
              </button>
            </div>

            <div className="academia-opportunity-list">

              <div className="academia-opportunity-item">
                <div className="academia-item-icon">◇</div>

                <div className="academia-item-content">
                  <h3>Industry Faculty Internship</h3>
                  <p>TechNova Solutions</p>
                  <span>4 weeks • Remote</span>
                </div>

                <span className="academia-status active">
                  Open
                </span>
              </div>

              <div className="academia-opportunity-item">
                <div className="academia-item-icon">◆</div>

                <div className="academia-item-content">
                  <h3>Industrial Training Program</h3>
                  <p>Infosys</p>
                  <span>2 weeks • Bengaluru</span>
                </div>

                <span className="academia-status active">
                  Open
                </span>
              </div>

              <div className="academia-opportunity-item">
                <div className="academia-item-icon">◈</div>

                <div className="academia-item-content">
                  <h3>Faculty Development Program</h3>
                  <p>Microsoft Learn</p>
                  <span>5 days • Online</span>
                </div>

                <span className="academia-status upcoming">
                  Upcoming
                </span>
              </div>

            </div>
          </div>


          {/* Collaboration */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  COLLABORATION
                </p>

                <h2>Industry Engagement</h2>
              </div>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-collaboration-list">

              <div className="academia-collaboration-item">
                <div>
                  <strong>Guest Lecture</strong>
                  <span>Amazon Web Services</span>
                </div>

                <b>Sep 28</b>
              </div>

              <div className="academia-collaboration-item">
                <div>
                  <strong>Innovation Workshop</strong>
                  <span>Wipro</span>
                </div>

                <b>Oct 04</b>
              </div>

              <div className="academia-collaboration-item">
                <div>
                  <strong>Live Industry Project</strong>
                  <span>TCS</span>
                </div>

                <b>Oct 12</b>
              </div>

            </div>

          </div>


          {/* Research */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  RESEARCH
                </p>

                <h2>Research Overview</h2>
              </div>

              <button className="academia-text-button">
                View projects →
              </button>
            </div>

            <div className="academia-research-content">

              <div className="academia-progress-row">
                <div>
                  <span>AI & Machine Learning</span>
                  <strong>72%</strong>
                </div>

                <div className="academia-progress">
                  <div
                    className="academia-progress-fill"
                    style={{ width: "72%" }}
                  />
                </div>
              </div>

              <div className="academia-progress-row">
                <div>
                  <span>Healthcare Technology</span>
                  <strong>58%</strong>
                </div>

                <div className="academia-progress">
                  <div
                    className="academia-progress-fill"
                    style={{ width: "58%" }}
                  />
                </div>
              </div>

              <div className="academia-progress-row">
                <div>
                  <span>Data Science</span>
                  <strong>46%</strong>
                </div>

                <div className="academia-progress">
                  <div
                    className="academia-progress-fill"
                    style={{ width: "46%" }}
                  />
                </div>
              </div>

            </div>

          </div>


          {/* Professional Development */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  PROFESSIONAL DEVELOPMENT
                </p>

                <h2>Upcoming Programs</h2>
              </div>

              <button className="academia-text-button">
                View all →
              </button>
            </div>

            <div className="academia-program-list">

              <div className="academia-program-item">
                <div className="academia-program-date">
                  <strong>05</strong>
                  <span>OCT</span>
                </div>

                <div>
                  <h3>AI in Healthcare</h3>
                  <p>Faculty Development Program</p>
                </div>
              </div>

              <div className="academia-program-item">
                <div className="academia-program-date">
                  <strong>14</strong>
                  <span>OCT</span>
                </div>

                <div>
                  <h3>Industry 4.0 Technologies</h3>
                  <p>Industrial Training</p>
                </div>
              </div>

              <div className="academia-program-item">
                <div className="academia-program-date">
                  <strong>22</strong>
                  <span>OCT</span>
                </div>

                <div>
                  <h3>Research Collaboration Meet</h3>
                  <p>Industry–Academia Workshop</p>
                </div>
              </div>

            </div>

          </div>

        </section>


        {/* Bottom Section */}
        <section className="academia-bottom-grid">

          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  RECENT ACTIVITY
                </p>

                <h2>Latest Updates</h2>
              </div>
            </div>

            <div className="academia-activity-list">

              <div className="academia-activity">
                <span className="academia-activity-dot" />
                <div>
                  <strong>
                    New faculty internship opportunity
                  </strong>
                  <p>
                    TechNova Solutions posted a new opportunity.
                  </p>
                  <small>2 hours ago</small>
                </div>
              </div>

              <div className="academia-activity">
                <span className="academia-activity-dot" />
                <div>
                  <strong>
                    Research collaboration approved
                  </strong>
                  <p>
                    Your collaboration proposal was accepted.
                  </p>
                  <small>Yesterday</small>
                </div>
              </div>

              <div className="academia-activity">
                <span className="academia-activity-dot" />
                <div>
                  <strong>
                    FDP registration opened
                  </strong>
                  <p>
                    Registration is now open for the upcoming FDP.
                  </p>
                  <small>2 days ago</small>
                </div>
              </div>

            </div>

          </div>


          <div className="academia-card academia-impact-card">

            <p className="academia-card-label">
              COLLABORATION IMPACT
            </p>

            <h2>
              Connecting faculty expertise with industry needs.
            </h2>

            <p>
              Build meaningful partnerships through internships,
              research, mentorship, workshops and real-world projects.
            </p>

            <button className="academia-primary-button">
              Explore Collaboration →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AcademiaDashboard;