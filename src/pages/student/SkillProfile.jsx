import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function SkillProfile() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              SKILL PROFILE
            </p>

            <h1>
              Your <span>skill profile.</span>
            </h1>

            <p className="student-header-description">
              Get a complete view of your strengths, proficiency
              levels and areas that need further development.
            </p>
          </div>

        </header>


        {/* ================= OVERALL SCORE ================= */}

        <section className="student-section">

          <div className="student-profile-score-card">

            <div className="student-score-circle">
              <strong>68%</strong>
              <span>Ready</span>
            </div>

            <div className="student-score-info">

              <p className="student-label">
                INDUSTRY READINESS
              </p>

              <h2>
                Your current readiness score
              </h2>

              <p>
                Your profile shows a good foundation in technical
                development. Strengthening backend development,
                databases and system design can improve your
                overall industry readiness.
              </p>

            </div>

          </div>

        </section>


        {/* ================= SKILL SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL SUMMARY
              </p>

              <h2>
                Your strengths and development areas
              </h2>
            </div>

            <button className="student-action">
              Retake Assessment →
            </button>

          </div>


          <div className="student-profile-summary-grid">

            <div className="student-summary-card">

              <span>STRONGEST AREA</span>

              <h3>
                Frontend Development
              </h3>

              <strong>
                82%
              </strong>

              <p>
                React, JavaScript, HTML and CSS
              </p>

            </div>


            <div className="student-summary-card">

              <span>DEVELOPING AREA</span>

              <h3>
                Backend Development
              </h3>

              <strong>
                61%
              </strong>

              <p>
                Node.js, APIs and server-side development
              </p>

            </div>


            <div className="student-summary-card">

              <span>IMPROVEMENT AREA</span>

              <h3>
                Database Skills
              </h3>

              <strong>
                45%
              </strong>

              <p>
                SQL, database design and querying
              </p>

            </div>

          </div>

        </section>


        {/* ================= TECHNICAL SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                TECHNICAL PROFICIENCY
              </p>

              <h2>
                Detailed skill analysis
              </h2>
            </div>

          </div>


          <div className="student-profile-skills">

            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>React</strong>
                <span>Frontend Development</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "82%" }}
                ></div>
              </div>

              <strong>82%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>JavaScript</strong>
                <span>Programming</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "80%" }}
                ></div>
              </div>

              <strong>80%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>C++</strong>
                <span>Programming & DSA</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "82%" }}
                ></div>
              </div>

              <strong>82%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>Node.js</strong>
                <span>Backend Development</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "61%" }}
                ></div>
              </div>

              <strong>61%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>MongoDB</strong>
                <span>Database</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "58%" }}
                ></div>
              </div>

              <strong>58%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>SQL</strong>
                <span>Database</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "45%" }}
                ></div>
              </div>

              <strong>45%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>Data Structures</strong>
                <span>Computer Science</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "65%" }}
                ></div>
              </div>

              <strong>65%</strong>

            </div>


            <div className="student-profile-skill-row">

              <div className="student-profile-skill-info">
                <strong>Algorithms</strong>
                <span>Problem Solving</span>
              </div>

              <div className="student-profile-skill-bar">
                <div
                  style={{ width: "60%" }}
                ></div>
              </div>

              <strong>60%</strong>

            </div>

          </div>

        </section>


        {/* ================= STRENGTHS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                STRENGTHS
              </p>

              <h2>
                What you're doing well
              </h2>
            </div>

          </div>


          <div className="student-strength-grid">

            <div className="student-strength-card">

              <span>01</span>

              <h3>
                Frontend Development
              </h3>

              <p>
                Strong understanding of modern frontend
                technologies and component-based development.
              </p>

            </div>


            <div className="student-strength-card">

              <span>02</span>

              <h3>
                Programming
              </h3>

              <p>
                Good programming foundation with experience in
                C++ and JavaScript.
              </p>

            </div>


            <div className="student-strength-card">

              <span>03</span>

              <h3>
                Teamwork
              </h3>

              <p>
                Demonstrates collaboration and communication
                skills required for project-based work.
              </p>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                DEVELOPMENT AREAS
              </p>

              <h2>
                Skills to improve next
              </h2>
            </div>

          </div>


          <div className="student-development-list">

            <div className="student-development-row">

              <div>
                <strong>SQL & Database Management</strong>

                <p>
                  Improve querying, database design and
                  data management fundamentals.
                </p>
              </div>

              <span>
                HIGH PRIORITY
              </span>

            </div>


            <div className="student-development-row">

              <div>
                <strong>System Design</strong>

                <p>
                  Learn software architecture, scalability and
                  system component design.
                </p>
              </div>

              <span>
                HIGH PRIORITY
              </span>

            </div>


            <div className="student-development-row">

              <div>
                <strong>Backend Development</strong>

                <p>
                  Strengthen API development, authentication
                  and server-side programming.
                </p>
              </div>

              <span>
                MEDIUM PRIORITY
              </span>

            </div>

          </div>

        </section>


        {/* ================= RECOMMENDATION ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                NEXT STEP
              </p>

              <h2>
                Improve your backend & database skills
              </h2>

              <p>
                Based on your current skill profile, improving
                Node.js and SQL can unlock more full-stack and
                backend opportunities.
              </p>

            </div>

            <button>
              View Learning Path →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default SkillProfile;