import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function FDPTraining() {
  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">
              FDP & TRAINING
            </p>

            <h1>
              Faculty Development <span>Programs</span>
            </h1>

            <p className="academia-header-text">
              Discover faculty development programs, workshops and
              certification opportunities from industry and academic partners.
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
              <span>Available Programs</span>
              <strong>24</strong>
              <small>12 starting soon</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>

            <div>
              <span>My Enrollments</span>
              <strong>05</strong>
              <small>2 currently active</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>

            <div>
              <span>Completed</span>
              <strong>11</strong>
              <small>Programs completed</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">♢</div>

            <div>
              <span>Certificates</span>
              <strong>09</strong>
              <small>Verified credentials</small>
            </div>
          </div>

        </section>


        {/* Program Categories */}
        <section className="academia-card">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                PROGRAM CATEGORIES
              </p>

              <h2>Explore Learning Areas</h2>
            </div>
          </div>

          <div className="academia-fdp-categories">

            <div className="academia-fdp-category">
              <div className="academia-fdp-category-icon">
                AI
              </div>

              <div>
                <h3>Artificial Intelligence</h3>
                <span>08 Programs</span>
              </div>
            </div>

            <div className="academia-fdp-category">
              <div className="academia-fdp-category-icon">
                CL
              </div>

              <div>
                <h3>Cloud & DevOps</h3>
                <span>05 Programs</span>
              </div>
            </div>

            <div className="academia-fdp-category">
              <div className="academia-fdp-category-icon">
                DS
              </div>

              <div>
                <h3>Data Science</h3>
                <span>04 Programs</span>
              </div>
            </div>

            <div className="academia-fdp-category">
              <div className="academia-fdp-category-icon">
                SE
              </div>

              <div>
                <h3>Software Engineering</h3>
                <span>04 Programs</span>
              </div>
            </div>

            <div className="academia-fdp-category">
              <div className="academia-fdp-category-icon">
                ED
              </div>

              <div>
                <h3>Teaching Innovation</h3>
                <span>03 Programs</span>
              </div>
            </div>

          </div>

        </section>


        {/* Featured Programs */}
        <section className="academia-card academia-fdp-section">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                FEATURED PROGRAMS
              </p>

              <h2>Recommended for You</h2>
            </div>

            <button className="academia-text-button">
              View all →
            </button>
          </div>


          <div className="academia-fdp-list">

            {/* Program 1 */}
            <div className="academia-fdp-item">

              <div className="academia-fdp-logo">
                AI
              </div>

              <div className="academia-fdp-content">

                <div className="academia-fdp-title">
                  <div>
                    <h3>
                      Generative AI in Higher Education
                    </h3>

                    <p>
                      Microsoft Learn • Faculty Development Program
                    </p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-fdp-meta">
                  <span>◇ 5 Days</span>
                  <span>◯ Online</span>
                  <span>◆ Advanced</span>
                  <span>▤ Certificate</span>
                </div>

                <p>
                  Explore generative AI applications in teaching,
                  research and academic administration with hands-on
                  learning sessions.
                </p>

                <div className="academia-fdp-footer">
                  <span>
                    Starts <strong>Oct 05, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Program →
                  </button>
                </div>

              </div>

            </div>


            {/* Program 2 */}
            <div className="academia-fdp-item">

              <div className="academia-fdp-logo">
                CD
              </div>

              <div className="academia-fdp-content">

                <div className="academia-fdp-title">
                  <div>
                    <h3>
                      Cloud Computing & DevOps
                    </h3>

                    <p>
                      Infosys • Industry Training Program
                    </p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-fdp-meta">
                  <span>◇ 7 Days</span>
                  <span>◯ Bengaluru</span>
                  <span>◆ Intermediate</span>
                  <span>▤ Sponsored</span>
                </div>

                <p>
                  Practical training covering cloud architecture,
                  DevOps automation and modern software deployment.
                </p>

                <div className="academia-fdp-footer">
                  <span>
                    Starts <strong>Oct 14, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Program →
                  </button>
                </div>

              </div>

            </div>


            {/* Program 3 */}
            <div className="academia-fdp-item">

              <div className="academia-fdp-logo">
                ED
              </div>

              <div className="academia-fdp-content">

                <div className="academia-fdp-title">
                  <div>
                    <h3>
                      Innovative Teaching with Technology
                    </h3>

                    <p>
                      SkillBridge Academy • FDP
                    </p>
                  </div>

                  <span className="academia-status upcoming">
                    Upcoming
                  </span>
                </div>

                <div className="academia-fdp-meta">
                  <span>◇ 3 Days</span>
                  <span>◯ Online</span>
                  <span>◆ Beginner</span>
                  <span>▤ Free</span>
                </div>

                <p>
                  Learn modern digital teaching methods, interactive
                  learning tools and technology-enabled education.
                </p>

                <div className="academia-fdp-footer">
                  <span>
                    Starts <strong>Oct 28, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Program →
                  </button>
                </div>

              </div>

            </div>


            {/* Program 4 */}
            <div className="academia-fdp-item">

              <div className="academia-fdp-logo">
                DS
              </div>

              <div className="academia-fdp-content">

                <div className="academia-fdp-title">
                  <div>
                    <h3>
                      Applied Data Science for Research
                    </h3>

                    <p>
                      TechNova Solutions • Research Workshop
                    </p>
                  </div>

                  <span className="academia-status active">
                    Open
                  </span>
                </div>

                <div className="academia-fdp-meta">
                  <span>◇ 4 Days</span>
                  <span>◯ Hybrid</span>
                  <span>◆ Advanced</span>
                  <span>▤ Certificate</span>
                </div>

                <p>
                  Strengthen research workflows through data analysis,
                  visualization and applied machine learning.
                </p>

                <div className="academia-fdp-footer">
                  <span>
                    Starts <strong>Nov 04, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Program →
                  </button>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* My Learning */}
        <section className="academia-card academia-fdp-learning">

          <div>
            <p className="academia-card-label">
              MY DEVELOPMENT
            </p>

            <h2>
              Continue your faculty development journey
            </h2>

            <p>
              You currently have 2 active programs and 3 upcoming
              registrations.
            </p>
          </div>

          <button className="academia-primary-button">
            View My Programs →
          </button>

        </section>

      </main>
    </div>
  );
}

export default FDPTraining;