import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function IndustrialTraining() {
  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">
              INDUSTRIAL TRAINING
            </p>

            <h1>
              Industry <span>Training</span>
            </h1>

            <p className="academia-header-text">
              Explore industry-led training programs that help faculty
              stay connected with current technologies and practices.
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
              <strong>14</strong>
              <small>Across multiple domains</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>

            <div>
              <span>Enrolled Programs</span>
              <strong>03</strong>
              <small>Currently participating</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>

            <div>
              <span>Completed</span>
              <strong>08</strong>
              <small>Training programs</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">♢</div>

            <div>
              <span>Certificates</span>
              <strong>07</strong>
              <small>Verified credentials</small>
            </div>
          </div>

        </section>


        {/* Training Categories */}
        <section className="academia-card">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                EXPLORE
              </p>

              <h2>Training Categories</h2>
            </div>
          </div>

          <div className="academia-training-categories">

            <div className="academia-training-category">
              <div className="academia-training-category-icon">
                AI
              </div>

              <div>
                <h3>Artificial Intelligence</h3>
                <p>4 programs</p>
              </div>
            </div>

            <div className="academia-training-category">
              <div className="academia-training-category-icon">
                CL
              </div>

              <div>
                <h3>Cloud Computing</h3>
                <p>3 programs</p>
              </div>
            </div>

            <div className="academia-training-category">
              <div className="academia-training-category-icon">
                DS
              </div>

              <div>
                <h3>Data Science</h3>
                <p>3 programs</p>
              </div>
            </div>

            <div className="academia-training-category">
              <div className="academia-training-category-icon">
                CY
              </div>

              <div>
                <h3>Cybersecurity</h3>
                <p>2 programs</p>
              </div>
            </div>

          </div>

        </section>


        {/* Available Training */}
        <section className="academia-card academia-training-section">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                INDUSTRY PROGRAMS
              </p>

              <h2>Available Training Programs</h2>
            </div>

            <button className="academia-text-button">
              View all →
            </button>
          </div>


          <div className="academia-training-list">

            {/* Program 1 */}
            <div className="academia-training-item">

              <div className="academia-training-logo">
                TN
              </div>

              <div className="academia-training-content">

                <div className="academia-training-title">
                  <div>
                    <h3>Generative AI for Higher Education</h3>
                    <p>TechNova Solutions</p>
                  </div>

                  <span className="academia-status active">
                    Enroll
                  </span>
                </div>

                <div className="academia-training-meta">
                  <span>◇ 5 Days</span>
                  <span>◯ Online</span>
                  <span>◆ Advanced</span>
                  <span>▤ Certificate</span>
                </div>

                <p>
                  Learn practical applications of generative AI,
                  responsible AI adoption and AI-powered education tools.
                </p>

                <div className="academia-training-bottom">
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
            <div className="academia-training-item">

              <div className="academia-training-logo">
                IF
              </div>

              <div className="academia-training-content">

                <div className="academia-training-title">
                  <div>
                    <h3>Cloud Architecture & DevOps</h3>
                    <p>Infosys</p>
                  </div>

                  <span className="academia-status active">
                    Enroll
                  </span>
                </div>

                <div className="academia-training-meta">
                  <span>◇ 7 Days</span>
                  <span>◯ Bengaluru</span>
                  <span>◆ Intermediate</span>
                  <span>▤ Sponsored</span>
                </div>

                <p>
                  Hands-on training covering cloud infrastructure,
                  DevOps workflows and modern deployment practices.
                </p>

                <div className="academia-training-bottom">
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
            <div className="academia-training-item">

              <div className="academia-training-logo">
                MS
              </div>

              <div className="academia-training-content">

                <div className="academia-training-title">
                  <div>
                    <h3>Azure AI & Machine Learning</h3>
                    <p>Microsoft Learn</p>
                  </div>

                  <span className="academia-status upcoming">
                    Upcoming
                  </span>
                </div>

                <div className="academia-training-meta">
                  <span>◇ 4 Days</span>
                  <span>◯ Online</span>
                  <span>◆ Intermediate</span>
                  <span>▤ Free</span>
                </div>

                <p>
                  Build practical knowledge of Azure AI services,
                  machine learning workflows and responsible AI.
                </p>

                <div className="academia-training-bottom">
                  <span>
                    Starts <strong>Oct 22, 2026</strong>
                  </span>

                  <button className="academia-primary-button">
                    View Program →
                  </button>
                </div>

              </div>

            </div>


            {/* Program 4 */}
            <div className="academia-training-item">

              <div className="academia-training-logo">
                AW
              </div>

              <div className="academia-training-content">

                <div className="academia-training-title">
                  <div>
                    <h3>Healthcare Data & Digital Transformation</h3>
                    <p>AWS Healthcare</p>
                  </div>

                  <span className="academia-status active">
                    Enroll
                  </span>
                </div>

                <div className="academia-training-meta">
                  <span>◇ 3 Days</span>
                  <span>◯ Hyderabad</span>
                  <span>◆ Advanced</span>
                  <span>▤ Certificate</span>
                </div>

                <p>
                  Explore healthcare data platforms, cloud solutions
                  and digital transformation strategies.
                </p>

                <div className="academia-training-bottom">
                  <span>
                    Starts <strong>Nov 02, 2026</strong>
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
        <section className="academia-card academia-learning-summary">

          <div>
            <p className="academia-card-label">
              MY LEARNING
            </p>

            <h2>Continue your professional development</h2>

            <p>
              You have 3 active programs. Continue your learning journey
              and earn verified industry credentials.
            </p>
          </div>

          <button className="academia-primary-button">
            View My Learning →
          </button>

        </section>

      </main>
    </div>
  );
}

export default IndustrialTraining;