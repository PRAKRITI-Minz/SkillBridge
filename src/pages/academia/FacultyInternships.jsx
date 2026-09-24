import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function FacultyInternships() {
  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">FACULTY OPPORTUNITIES</p>

            <h1>
              Faculty <span>Opportunities</span>
            </h1>

            <p className="academia-header-text">
              Discover internships, industrial training, FDPs and
              professional opportunities offered by industry partners.
            </p>
          </div>

          <div className="academia-profile">
            <div className="academia-avatar">DS</div>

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
              <span>Available Opportunities</span>
              <strong>18</strong>
              <small>Across 9 organizations</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>
            <div>
              <span>Faculty Internships</span>
              <strong>07</strong>
              <small>3 newly added</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>
            <div>
              <span>Training Programs</span>
              <strong>06</strong>
              <small>Upcoming programs</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">♢</div>
            <div>
              <span>My Applications</span>
              <strong>04</strong>
              <small>2 under review</small>
            </div>
          </div>

        </section>


        {/* Search / Filters */}
        <section className="academia-card academia-opportunity-toolbar">

          <div className="academia-search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search faculty opportunities..."
            />
          </div>

          <select>
            <option>All Opportunities</option>
            <option>Faculty Internship</option>
            <option>Industrial Training</option>
            <option>FDP</option>
            <option>Workshop</option>
          </select>

          <select>
            <option>All Locations</option>
            <option>Remote</option>
            <option>Bengaluru</option>
            <option>Hyderabad</option>
            <option>Delhi</option>
          </select>

        </section>


        {/* Opportunities */}
        <section className="academia-card">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                DISCOVER
              </p>

              <h2>Recommended Opportunities</h2>
            </div>

            <button className="academia-text-button">
              Sort by relevance ↓
            </button>
          </div>


          <div className="academia-faculty-opportunity-list">

            {/* Opportunity 1 */}
            <div className="academia-faculty-opportunity">

              <div className="academia-opportunity-company">
                TN
              </div>

              <div className="academia-faculty-opportunity-content">

                <div className="academia-opportunity-title-row">
                  <div>
                    <h3>Industry Faculty Internship</h3>
                    <p>TechNova Solutions</p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-opportunity-meta">
                  <span>◇ 4 Weeks</span>
                  <span>◯ Remote</span>
                  <span>◆ AI / ML</span>
                  <span>▤ Paid</span>
                </div>

                <p className="academia-opportunity-description">
                  Work with the AI research team on real-world machine
                  learning applications and industry research problems.
                </p>

                <div className="academia-opportunity-footer">
                  <span>
                    Deadline: <strong>Oct 12, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Opportunity →
                  </button>
                </div>

              </div>

            </div>


            {/* Opportunity 2 */}
            <div className="academia-faculty-opportunity">

              <div className="academia-opportunity-company">
                IF
              </div>

              <div className="academia-faculty-opportunity-content">

                <div className="academia-opportunity-title-row">
                  <div>
                    <h3>Industrial Training Program</h3>
                    <p>Infosys</p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-opportunity-meta">
                  <span>◇ 2 Weeks</span>
                  <span>◯ Bengaluru</span>
                  <span>◆ Cloud Computing</span>
                  <span>▤ Sponsored</span>
                </div>

                <p className="academia-opportunity-description">
                  Faculty immersion program focused on enterprise
                  technologies, cloud infrastructure and modern software
                  engineering practices.
                </p>

                <div className="academia-opportunity-footer">
                  <span>
                    Deadline: <strong>Oct 18, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Opportunity →
                  </button>
                </div>

              </div>

            </div>


            {/* Opportunity 3 */}
            <div className="academia-faculty-opportunity">

              <div className="academia-opportunity-company">
                ML
              </div>

              <div className="academia-faculty-opportunity-content">

                <div className="academia-opportunity-title-row">
                  <div>
                    <h3>Faculty Development Program</h3>
                    <p>Microsoft Learn</p>
                  </div>

                  <span className="academia-status upcoming">
                    Upcoming
                  </span>
                </div>

                <div className="academia-opportunity-meta">
                  <span>◇ 5 Days</span>
                  <span>◯ Online</span>
                  <span>◆ Cloud & AI</span>
                  <span>▤ Free</span>
                </div>

                <p className="academia-opportunity-description">
                  A faculty development program covering cloud computing,
                  generative AI and emerging technology education.
                </p>

                <div className="academia-opportunity-footer">
                  <span>
                    Starts: <strong>Oct 05, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Opportunity →
                  </button>
                </div>

              </div>

            </div>


            {/* Opportunity 4 */}
            <div className="academia-faculty-opportunity">

              <div className="academia-opportunity-company">
                AW
              </div>

              <div className="academia-faculty-opportunity-content">

                <div className="academia-opportunity-title-row">
                  <div>
                    <h3>Healthcare Technology Workshop</h3>
                    <p>AWS Healthcare</p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-opportunity-meta">
                  <span>◇ 3 Days</span>
                  <span>◯ Hyderabad</span>
                  <span>◆ HealthTech</span>
                  <span>▤ Sponsored</span>
                </div>

                <p className="academia-opportunity-description">
                  Explore cloud-based healthcare solutions, data platforms
                  and digital transformation through practical workshops.
                </p>

                <div className="academia-opportunity-footer">
                  <span>
                    Deadline: <strong>Oct 24, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Opportunity →
                  </button>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* Application Status */}
        <section className="academia-card academia-application-summary">

          <div>
            <p className="academia-card-label">
              APPLICATION TRACKER
            </p>

            <h2>Keep track of your applications</h2>

            <p>
              Monitor submitted applications, interview schedules and
              opportunity status from one place.
            </p>
          </div>

          <button className="academia-primary-button">
            View My Applications →
          </button>

        </section>

      </main>
    </div>
  );
}

export default FacultyInternships;