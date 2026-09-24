import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function CareerPath() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              CAREER PATH
            </p>

            <h1>
              Shape your <span>career.</span>
            </h1>

            <p className="student-header-description">
              Explore career paths that match your skills,
              interests and current level of industry readiness.
            </p>
          </div>

        </header>


        {/* ================= CURRENT DIRECTION ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                YOUR CURRENT DIRECTION
              </p>

              <h2>
                Recommended career path
              </h2>
            </div>

          </div>


          <div className="student-career-highlight">

            <div className="student-career-icon">
              ◈
            </div>

            <div className="student-career-info">

              <p className="student-label">
                PRIMARY RECOMMENDATION
              </p>

              <h2>
                Full Stack Developer
              </h2>

              <p>
                Your current frontend, programming and web
                development skills provide a strong foundation
                for a full-stack development career.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>

            </div>

            <div className="student-career-match">

              <strong>
                84%
              </strong>

              <span>
                Profile Match
              </span>

            </div>

          </div>

        </section>


        {/* ================= CAREER OPTIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                EXPLORE CAREERS
              </p>

              <h2>
                Career paths matching your profile
              </h2>
            </div>

          </div>


          <div className="student-career-grid">

            {/* Career 1 */}

            <div className="student-career-card">

              <div className="student-card-icon">
                ◇
              </div>

              <h3>
                Frontend Developer
              </h3>

              <p>
                Build responsive and interactive web
                applications using modern frontend technologies.
              </p>

              <div className="student-career-skills">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              <div className="student-career-footer">
                <span>Match</span>
                <strong>91%</strong>
              </div>

              <button>
                Explore Path →
              </button>

            </div>


            {/* Career 2 */}

            <div className="student-career-card">

              <div className="student-card-icon">
                ◈
              </div>

              <h3>
                Full Stack Developer
              </h3>

              <p>
                Develop complete web applications across
                frontend, backend and database layers.
              </p>

              <div className="student-career-skills">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>

              <div className="student-career-footer">
                <span>Match</span>
                <strong>84%</strong>
              </div>

              <button>
                Explore Path →
              </button>

            </div>


            {/* Career 3 */}

            <div className="student-career-card">

              <div className="student-card-icon">
                ▣
              </div>

              <h3>
                Software Developer
              </h3>

              <p>
                Design, implement and maintain software
                applications using strong programming skills.
              </p>

              <div className="student-career-skills">
                <span>C++</span>
                <span>DSA</span>
                <span>OOP</span>
              </div>

              <div className="student-career-footer">
                <span>Match</span>
                <strong>79%</strong>
              </div>

              <button>
                Explore Path →
              </button>

            </div>


            {/* Career 4 */}

            <div className="student-career-card">

              <div className="student-card-icon">
                ◇
              </div>

              <h3>
                Backend Developer
              </h3>

              <p>
                Build APIs, backend services, databases and
                scalable server-side applications.
              </p>

              <div className="student-career-skills">
                <span>Node.js</span>
                <span>SQL</span>
                <span>APIs</span>
              </div>

              <div className="student-career-footer">
                <span>Match</span>
                <strong>73%</strong>
              </div>

              <button>
                Explore Path →
              </button>

            </div>

          </div>

        </section>


        {/* ================= CAREER ROADMAP ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                RECOMMENDED ROADMAP
              </p>

              <h2>
                Your path to Full Stack Development
              </h2>
            </div>

          </div>


          <div className="student-roadmap">

            {/* Step 1 */}

            <div className="student-roadmap-item">

              <div className="student-roadmap-number">
                01
              </div>

              <div className="student-roadmap-content">

                <span>
                  COMPLETED
                </span>

                <h3>
                  Frontend Fundamentals
                </h3>

                <p>
                  HTML, CSS, JavaScript and responsive
                  web development.
                </p>

              </div>

            </div>


            {/* Step 2 */}

            <div className="student-roadmap-item">

              <div className="student-roadmap-number">
                02
              </div>

              <div className="student-roadmap-content">

                <span>
                  CURRENT
                </span>

                <h3>
                  React Development
                </h3>

                <p>
                  Components, routing, state management and
                  modern React application development.
                </p>

              </div>

            </div>


            {/* Step 3 */}

            <div className="student-roadmap-item">

              <div className="student-roadmap-number">
                03
              </div>

              <div className="student-roadmap-content">

                <span>
                  NEXT
                </span>

                <h3>
                  Backend Development
                </h3>

                <p>
                  Learn Node.js, APIs, authentication and
                  server-side application development.
                </p>

              </div>

            </div>


            {/* Step 4 */}

            <div className="student-roadmap-item">

              <div className="student-roadmap-number">
                04
              </div>

              <div className="student-roadmap-content">

                <span>
                  UPCOMING
                </span>

                <h3>
                  Databases & System Design
                </h3>

                <p>
                  Strengthen SQL, database design, scalability
                  and system architecture fundamentals.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                WHAT TO IMPROVE
              </p>

              <h2>
                Skills needed for your target career
              </h2>
            </div>

          </div>


          <div className="student-career-gaps">

            <div>
              <strong>
                Node.js
              </strong>

              <span>
                Current: 61%
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "61%" }}
                ></div>
              </div>

              <small>
                Recommended target: 80%
              </small>
            </div>


            <div>
              <strong>
                SQL
              </strong>

              <span>
                Current: 45%
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "45%" }}
                ></div>
              </div>

              <small>
                Recommended target: 75%
              </small>
            </div>


            <div>
              <strong>
                System Design
              </strong>

              <span>
                Current: 38%
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "38%" }}
                ></div>
              </div>

              <small>
                Recommended target: 70%
              </small>
            </div>

          </div>

        </section>


        {/* ================= CTA ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                BUILD YOUR NEXT STEP
              </p>

              <h2>
                Start your personalized learning roadmap
              </h2>

              <p>
                Follow a structured learning path based on
                your current skills and target career.
              </p>

            </div>

            <button>
              View Learning Roadmap →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default CareerPath;
