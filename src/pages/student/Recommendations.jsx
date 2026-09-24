import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function Recommendations() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              RECOMMENDATIONS
            </p>

            <h1>
              Opportunities matched <span>for you.</span>
            </h1>

            <p className="student-header-description">
              Discover internships, jobs and learning opportunities
              based on your skills, career interests and readiness.
            </p>
          </div>

        </header>


        {/* ================= MATCH SUMMARY ================= */}

        <section className="student-section">

          <div className="student-recommendation-summary">

            <div>
              <p className="student-label">
                PERSONALIZED MATCHING
              </p>

              <h2>
                Your recommendations are based on your skill profile
              </h2>

              <p>
                SkillBridge compares your skills with the requirements
                of opportunities and highlights where your profile
                matches or needs improvement.
              </p>
            </div>

            <div className="student-match-score">

              <strong>
                87%
              </strong>

              <span>
                Top Match
              </span>

            </div>

          </div>

        </section>


        {/* ================= INTERNSHIPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                INTERNSHIPS
              </p>

              <h2>
                Recommended internships
              </h2>
            </div>

            <button className="student-action">
              View All →
            </button>

          </div>


          <div className="student-recommendation-grid">

            {/* ================= CARD 1 ================= */}

            <div className="student-recommendation-card">

              <div className="student-recommendation-top">

                <div className="student-card-icon">
                  ◇
                </div>

                <span className="student-match-badge">
                  87% MATCH
                </span>

              </div>

              <h3>
                Frontend Developer Intern
              </h3>

              <p className="student-company">
                TechNova Solutions
              </p>

              <p>
                Work on modern web applications and contribute
                to production-level frontend development.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>Git</span>
              </div>

              <div className="student-recommendation-details">
                <span>6 Months</span>
                <span>Hybrid</span>
                <span>Paid</span>
              </div>

              <button>
                View Opportunity →
              </button>

            </div>


            {/* ================= CARD 2 ================= */}

            <div className="student-recommendation-card">

              <div className="student-recommendation-top">

                <div className="student-card-icon">
                  ◈
                </div>

                <span className="student-match-badge">
                  81% MATCH
                </span>

              </div>

              <h3>
                Full Stack Development Intern
              </h3>

              <p className="student-company">
                InnovateX Labs
              </p>

              <p>
                Build complete web applications using frontend,
                backend and database technologies.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>

              <div className="student-recommendation-details">
                <span>4 Months</span>
                <span>Remote</span>
                <span>Paid</span>
              </div>

              <button>
                View Opportunity →
              </button>

            </div>


            {/* ================= CARD 3 ================= */}

            <div className="student-recommendation-card">

              <div className="student-recommendation-top">

                <div className="student-card-icon">
                  ▣
                </div>

                <span className="student-match-badge">
                  74% MATCH
                </span>

              </div>

              <h3>
                Software Developer Intern
              </h3>

              <p className="student-company">
                DataSphere Technologies
              </p>

              <p>
                Solve software engineering problems and work
                with development teams on real-world systems.
              </p>

              <div className="student-tags">
                <span>C++</span>
                <span>DSA</span>
                <span>SQL</span>
              </div>

              <div className="student-recommendation-details">
                <span>6 Months</span>
                <span>On-site</span>
                <span>Paid</span>
              </div>

              <button>
                View Opportunity →
              </button>

            </div>

          </div>

        </section>


        {/* ================= WHY MATCH ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MATCH EXPLANATION
              </p>

              <h2>
                Why this opportunity matches you
              </h2>
            </div>

          </div>


          <div className="student-match-explanation">

            <div className="student-match-explanation-header">

              <div>
                <span className="student-match-badge">
                  87% MATCH
                </span>

                <h3>
                  Frontend Developer Intern
                </h3>

                <p>
                  TechNova Solutions
                </p>
              </div>

            </div>


            <div className="student-match-factors">

              <div className="student-match-factor">

                <div>
                  <strong>
                    React
                  </strong>

                  <span>
                    Your skill
                  </span>
                </div>

                <strong>
                  95%
                </strong>

              </div>


              <div className="student-match-factor">

                <div>
                  <strong>
                    JavaScript
                  </strong>

                  <span>
                    Your skill
                  </span>
                </div>

                <strong>
                  92%
                </strong>

              </div>


              <div className="student-match-factor">

                <div>
                  <strong>
                    Git
                  </strong>

                  <span>
                    Your skill
                  </span>
                </div>

                <strong>
                  84%
                </strong>

              </div>


              <div className="student-match-factor">

                <div>
                  <strong>
                    Backend Development
                  </strong>

                  <span>
                    Skill gap
                  </span>
                </div>

                <strong>
                  58%
                </strong>

              </div>

            </div>


            <div className="student-match-insight">

              <span>◆</span>

              <p>
                Your strongest matches are React and JavaScript.
                Improving backend development could increase your
                eligibility for full-stack opportunities as well.
              </p>

            </div>

          </div>

        </section>


        {/* ================= LEARNING RECOMMENDATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                LEARNING
              </p>

              <h2>
                Recommended learning for you
              </h2>
            </div>

            <button className="student-action">
              View Learning →
            </button>

          </div>


          <div className="student-recommendation-learning-grid">

            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ◈
              </div>

              <span>
                HIGH PRIORITY
              </span>

              <h3>
                SQL & Database Fundamentals
              </h3>

              <p>
                Improve your database skills to qualify for
                more backend and full-stack roles.
              </p>

              <button>
                Start Learning →
              </button>

            </div>


            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ◇
              </div>

              <span>
                HIGH PRIORITY
              </span>

              <h3>
                Node.js Backend Development
              </h3>

              <p>
                Strengthen your backend skills and improve
                your full-stack opportunity matches.
              </p>

              <button>
                Start Learning →
              </button>

            </div>


            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ▣
              </div>

              <span>
                MEDIUM PRIORITY
              </span>

              <h3>
                System Design Fundamentals
              </h3>

              <p>
                Build knowledge of scalable systems and
                software architecture.
              </p>

              <button>
                Start Learning →
              </button>

            </div>

          </div>

        </section>


        {/* ================= CAREER RECOMMENDATION ================= */}

        <section className="student-section">

          <div className="student-recommendation-banner">

            <div>

              <p className="student-label">
                CAREER INSIGHT
              </p>

              <h2>
                Your profile is aligned with Full Stack Development
              </h2>

              <p>
                Continue improving your backend and database skills
                to expand the range of opportunities you can apply for.
              </p>

            </div>

            <button>
              View Career Path →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Recommendations;