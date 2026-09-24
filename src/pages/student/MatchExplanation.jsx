import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function MatchExplanation() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              MATCH EXPLANATION
            </p>

            <h1>
              Understand your <span>match.</span>
            </h1>

            <p className="student-header-description">
              See how your skills compare with an opportunity's
              requirements and understand what you can improve.
            </p>
          </div>

        </header>


        {/* ================= OPPORTUNITY ================= */}

        <section className="student-section">

          <div className="student-match-opportunity">

            <div className="student-card-icon">
              ◇
            </div>

            <div>
              <p className="student-label">
                SELECTED OPPORTUNITY
              </p>

              <h2>
                Frontend Developer Intern
              </h2>

              <p>
                TechNova Solutions
              </p>
            </div>

            <div className="student-match-score">

              <strong>
                87%
              </strong>

              <span>
                Overall Match
              </span>

            </div>

          </div>

        </section>


        {/* ================= MATCH OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MATCH OVERVIEW
              </p>

              <h2>
                How your profile matches
              </h2>
            </div>

          </div>


          <div className="student-match-overview-grid">

            <div className="student-match-overview-card">

              <strong>
                4
              </strong>

              <span>
                Strong Matches
              </span>

              <p>
                Skills where your proficiency meets or exceeds
                the opportunity requirement.
              </p>

            </div>


            <div className="student-match-overview-card">

              <strong>
                2
              </strong>

              <span>
                Partial Matches
              </span>

              <p>
                Skills where you have a foundation but need
                additional development.
              </p>

            </div>


            <div className="student-match-overview-card">

              <strong>
                1
              </strong>

              <span>
                Skill Gap
              </span>

              <p>
                A required skill that currently needs
                significant improvement.
              </p>

            </div>

          </div>

        </section>


        {/* ================= SKILL COMPARISON ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL COMPARISON
              </p>

              <h2>
                Your skills vs opportunity requirements
              </h2>
            </div>

          </div>


          <div className="student-match-table">

            {/* HEADER */}

            <div className="student-match-table-header">

              <span>
                SKILL
              </span>

              <span>
                YOUR LEVEL
              </span>

              <span>
                REQUIRED
              </span>

              <span>
                STATUS
              </span>

            </div>


            {/* REACT */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  React
                </strong>

                <small>
                  Frontend Development
                </small>
              </div>

              <strong>
                82%
              </strong>

              <span>
                70%
              </span>

              <span className="student-match-status strong">
                Strong Match
              </span>

            </div>


            {/* JAVASCRIPT */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  JavaScript
                </strong>

                <small>
                  Programming
                </small>
              </div>

              <strong>
                80%
              </strong>

              <span>
                75%
              </span>

              <span className="student-match-status strong">
                Strong Match
              </span>

            </div>


            {/* HTML/CSS */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  HTML & CSS
                </strong>

                <small>
                  Web Development
                </small>
              </div>

              <strong>
                88%
              </strong>

              <span>
                65%
              </span>

              <span className="student-match-status strong">
                Strong Match
              </span>

            </div>


            {/* GIT */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  Git
                </strong>

                <small>
                  Development Tools
                </small>
              </div>

              <strong>
                70%
              </strong>

              <span>
                65%
              </span>

              <span className="student-match-status strong">
                Strong Match
              </span>

            </div>


            {/* NODE */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  Node.js
                </strong>

                <small>
                  Backend Development
                </small>
              </div>

              <strong>
                61%
              </strong>

              <span>
                70%
              </span>

              <span className="student-match-status partial">
                Partial Match
              </span>

            </div>


            {/* SQL */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  SQL
                </strong>

                <small>
                  Database
                </small>
              </div>

              <strong>
                45%
              </strong>

              <span>
                60%
              </span>

              <span className="student-match-status partial">
                Partial Match
              </span>

            </div>


            {/* SYSTEM DESIGN */}

            <div className="student-match-table-row">

              <div>
                <strong>
                  System Design
                </strong>

                <small>
                  Software Architecture
                </small>
              </div>

              <strong>
                38%
              </strong>

              <span>
                55%
              </span>

              <span className="student-match-status gap">
                Skill Gap
              </span>

            </div>

          </div>

        </section>


        {/* ================= WHY YOU MATCH ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MATCH INSIGHTS
              </p>

              <h2>
                Why you are a strong candidate
              </h2>
            </div>

          </div>


          <div className="student-insight-grid">

            <div className="student-insight-card">

              <span>
                01
              </span>

              <h3>
                Strong frontend foundation
              </h3>

              <p>
                Your React, JavaScript and HTML/CSS proficiency
                aligns well with the core frontend requirements.
              </p>

            </div>


            <div className="student-insight-card">

              <span>
                02
              </span>

              <h3>
                Relevant technical skills
              </h3>

              <p>
                Your existing Git and development experience
                supports the workflow expected for this role.
              </p>

            </div>


            <div className="student-insight-card">

              <span>
                03
              </span>

              <h3>
                Clear development path
              </h3>

              <p>
                Your backend skill gaps are identifiable and
                can be improved through the recommended learning
                roadmap.
              </p>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                IMPROVEMENT AREAS
              </p>

              <h2>
                Skills that could improve your match
              </h2>
            </div>

          </div>


          <div className="student-match-improvements">

            <div className="student-match-improvement">

              <div>
                <strong>
                  System Design
                </strong>

                <p>
                  Current proficiency: 38%
                </p>
              </div>

              <span>
                HIGH PRIORITY
              </span>

            </div>


            <div className="student-match-improvement">

              <div>
                <strong>
                  SQL
                </strong>

                <p>
                  Current proficiency: 45%
                </p>
              </div>

              <span>
                MEDIUM PRIORITY
              </span>

            </div>


            <div className="student-match-improvement">

              <div>
                <strong>
                  Node.js
                </strong>

                <p>
                  Current proficiency: 61%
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
                RECOMMENDED ACTION
              </p>

              <h2>
                Improve your backend skills
              </h2>

              <p>
                Complete the recommended Node.js and SQL learning
                modules to strengthen your profile for full-stack
                and backend opportunities.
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

export default MatchExplanation;