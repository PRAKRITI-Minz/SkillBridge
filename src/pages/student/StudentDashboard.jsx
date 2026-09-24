import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function StudentDashboard() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              STUDENT PORTAL
            </p>

            <h1>
              Welcome back, <span>Student.</span>
            </h1>

            <p className="student-header-description">
              Track your skills, discover opportunities and build
              your career with SkillBridge.
            </p>
          </div>

          <div className="student-profile-mini">
            <div className="student-avatar">
              S
            </div>

            <div>
              <strong>Student Name</strong>
              <span>CSE • 2nd Year</span>
            </div>
          </div>

        </header>


        {/* ================= SKILL OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-section-heading">
            <div>
              <p className="student-label">
                YOUR PROGRESS
              </p>

              <h2>
                Skill Overview
              </h2>
            </div>
          </div>


          <div className="student-stats-grid">

            <div className="student-stat-card">
              <span>OVERALL READINESS</span>
              <strong>68%</strong>
              <small>+8% this month</small>
            </div>

            <div className="student-stat-card">
              <span>TECHNICAL SKILLS</span>
              <strong>72%</strong>
              <small>Good progress</small>
            </div>

            <div className="student-stat-card">
              <span>SOFT SKILLS</span>
              <strong>64%</strong>
              <small>Needs improvement</small>
            </div>

            <div className="student-stat-card">
              <span>SKILLS VERIFIED</span>
              <strong>08</strong>
              <small>Out of 12 skills</small>
            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL ANALYSIS
              </p>

              <h2>
                Your Skill Gaps
              </h2>
            </div>

            <button
              className="student-outline-button"
              onClick={() => window.location.href = "/student/skills"}
            >
              View All Skills →
            </button>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <strong>React</strong>
                <span>82%</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <small>Strong</small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <strong>Node.js</strong>
                <span>61%</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "61%" }}
                ></div>
              </div>

              <small>Developing</small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <strong>SQL</strong>
                <span>45%</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "45%" }}
                ></div>
              </div>

              <small>Needs Improvement</small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <strong>System Design</strong>
                <span>38%</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "38%" }}
                ></div>
              </div>

              <small>Skill Gap</small>

            </div>

          </div>

        </section>


        {/* ================= RECOMMENDED OPPORTUNITIES ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PERSONALIZED FOR YOU
              </p>

              <h2>
                Recommended Opportunities
              </h2>
            </div>

            <button
              className="student-outline-button"
              onClick={() => window.location.href = "/student/opportunities"}
            >
              View All →
            </button>

          </div>


          <div className="student-opportunity-grid">

            <div className="student-opportunity-card">

              <div className="student-card-icon">
                ◇
              </div>

              <div className="student-opportunity-content">

                <span className="student-opportunity-type">
                  INTERNSHIP
                </span>

                <h3>
                  Frontend Developer Intern
                </h3>

                <p>
                  TechNova Solutions
                </p>

                <div className="student-tag-row">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>Git</span>
                </div>

              </div>

              <div className="student-match">
                <strong>87%</strong>
                <span>Match</span>
              </div>

            </div>


            <div className="student-opportunity-card">

              <div className="student-card-icon">
                ◆
              </div>

              <div className="student-opportunity-content">

                <span className="student-opportunity-type">
                  INTERNSHIP
                </span>

                <h3>
                  Full Stack Development Intern
                </h3>

                <p>
                  InnovateX Labs
                </p>

                <div className="student-tag-row">
                  <span>React</span>
                  <span>Node</span>
                  <span>MongoDB</span>
                </div>

              </div>

              <div className="student-match">
                <strong>81%</strong>
                <span>Match</span>
              </div>

            </div>


            <div className="student-opportunity-card">

              <div className="student-card-icon">
                ▣
              </div>

              <div className="student-opportunity-content">

                <span className="student-opportunity-type">
                  INTERNSHIP
                </span>

                <h3>
                  Software Development Intern
                </h3>

                <p>
                  DataSphere Technologies
                </p>

                <div className="student-tag-row">
                  <span>C++</span>
                  <span>DSA</span>
                  <span>SQL</span>
                </div>

              </div>

              <div className="student-match">
                <strong>74%</strong>
                <span>Match</span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= LEARNING ================= */}

        <section className="student-section">

          <div className="student-learning-card">

            <div>

              <p className="student-label">
                RECOMMENDED LEARNING
              </p>

              <h2>
                Strengthen your backend skills.
              </h2>

              <p>
                Your current Node.js proficiency is 61%.
                Complete the recommended backend learning path
                to improve your career readiness.
              </p>

            </div>

            <button
              className="student-primary-button"
              onClick={() => window.location.href = "/student/learning"}
            >
              View Learning Path →
            </button>

          </div>

        </section>


        {/* ================= APPLICATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                APPLICATIONS
              </p>

              <h2>
                Recent Applications
              </h2>
            </div>

            <button
              className="student-outline-button"
              onClick={() => window.location.href = "/student/applications"}
            >
              View All →
            </button>

          </div>


          <div className="student-application-list">

            <div className="student-application-row">

              <div>
                <strong>Frontend Developer Intern</strong>
                <span>TechNova Solutions</span>
              </div>

              <span className="student-status review">
                Under Review
              </span>

            </div>


            <div className="student-application-row">

              <div>
                <strong>Backend Developer Intern</strong>
                <span>InnovateX Labs</span>
              </div>

              <span className="student-status shortlisted">
                Shortlisted
              </span>

            </div>


            <div className="student-application-row">

              <div>
                <strong>Software Development Intern</strong>
                <span>DataSphere Technologies</span>
              </div>

              <span className="student-status applied">
                Applied
              </span>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default StudentDashboard;