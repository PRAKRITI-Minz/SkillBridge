import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function SkillAssessment() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              SKILL ASSESSMENT
            </p>

            <h1>
              Discover your <span>strengths.</span>
            </h1>

            <p className="student-header-description">
              Complete your assessment to understand your current
              skills, identify gaps and improve your industry readiness.
            </p>
          </div>

        </header>


        {/* ================= ASSESSMENT INTRO ================= */}

        <section className="student-section">

          <div className="student-assessment-intro">

            <div className="student-assessment-icon">
              ◈
            </div>

            <div>
              <p className="student-label">
                PERSONALIZED ASSESSMENT
              </p>

              <h2>
                Let's understand your skill level
              </h2>

              <p>
                Answer the following questions based on your current
                knowledge and experience. Your responses will be used
                to build your SkillBridge profile and identify areas
                for improvement.
              </p>
            </div>

          </div>

        </section>


        {/* ================= PROGRESS ================= */}

        <section className="student-section">

          <div className="student-assessment-progress">

            <div>
              <span>
                ASSESSMENT PROGRESS
              </span>

              <strong>
                Question 1 of 5
              </strong>
            </div>

            <div className="student-assessment-progress-bar">
              <div
                style={{ width: "20%" }}
              ></div>
            </div>

          </div>

        </section>


        {/* ================= QUESTION 1 ================= */}

        <section className="student-section">

          <div className="student-question-card">

            <span className="student-question-number">
              QUESTION 01
            </span>

            <h2>
              How would you rate your experience with React?
            </h2>

            <p>
              Choose the option that best represents your current
              practical knowledge.
            </p>


            <div className="student-options">

              <label className="student-option">
                <input
                  type="radio"
                  name="react"
                />

                <div>
                  <strong>Beginner</strong>

                  <span>
                    I understand the basics and have limited
                    practical experience.
                  </span>
                </div>
              </label>


              <label className="student-option">
                <input
                  type="radio"
                  name="react"
                />

                <div>
                  <strong>Intermediate</strong>

                  <span>
                    I can build applications and understand
                    common React concepts.
                  </span>
                </div>
              </label>


              <label className="student-option">
                <input
                  type="radio"
                  name="react"
                />

                <div>
                  <strong>Advanced</strong>

                  <span>
                    I can build complex applications and work
                    confidently with React.
                  </span>
                </div>
              </label>


              <label className="student-option">
                <input
                  type="radio"
                  name="react"
                />

                <div>
                  <strong>Expert</strong>

                  <span>
                    I have extensive experience building and
                    optimizing production React applications.
                  </span>
                </div>
              </label>

            </div>


            {/* ================= BUTTONS ================= */}

            <div className="student-assessment-actions">

              <button
                className="student-assessment-back"
                type="button"
              >
                ← Previous
              </button>

              <button
                className="student-assessment-next"
                type="button"
              >
                Next Question →
              </button>

            </div>

          </div>

        </section>


        {/* ================= ASSESSMENT AREAS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ASSESSMENT AREAS
              </p>

              <h2>
                What we evaluate
              </h2>
            </div>

          </div>


          <div className="student-assessment-grid">

            <div className="student-assessment-area">
              <span>01</span>

              <h3>
                Technical Skills
              </h3>

              <p>
                Programming, web development, databases and
                computer science fundamentals.
              </p>
            </div>


            <div className="student-assessment-area">
              <span>02</span>

              <h3>
                Problem Solving
              </h3>

              <p>
                Logical thinking, algorithms and ability to
                approach technical problems.
              </p>
            </div>


            <div className="student-assessment-area">
              <span>03</span>

              <h3>
                Professional Skills
              </h3>

              <p>
                Communication, teamwork and other workplace
                competencies.
              </p>
            </div>

          </div>

        </section>


        {/* ================= INFO ================= */}

        <section className="student-section">

          <div className="student-assessment-note">

            <span>◆</span>

            <p>
              Your assessment results will be used to generate
              personalized skill-gap insights, learning
              recommendations and opportunity matches.
            </p>

          </div>

        </section>

      </main>

    </div>
  );
}

export default SkillAssessment;