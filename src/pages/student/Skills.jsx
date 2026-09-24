import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function Skills() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              SKILLS & ASSESSMENT
            </p>

            <h1>
              Build your <span>skill profile.</span>
            </h1>

            <p className="student-header-description">
              Assess your abilities, identify skill gaps and
              understand what you need to become industry-ready.
            </p>
          </div>

        </header>


        {/* ================= SKILL SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL OVERVIEW
              </p>

              <h2>
                Your current proficiency
              </h2>
            </div>

            <button className="student-action">
              Take Assessment →
            </button>

          </div>


          <div className="student-stats">

            <div className="student-stat-card">
              <span>TOTAL SKILLS</span>
              <strong>12</strong>
              <small>Added to your profile</small>
            </div>

            <div className="student-stat-card">
              <span>VERIFIED SKILLS</span>
              <strong>08</strong>
              <small>Assessment verified</small>
            </div>

            <div className="student-stat-card">
              <span>STRONG SKILLS</span>
              <strong>05</strong>
              <small>Above 75% proficiency</small>
            </div>

            <div className="student-stat-card">
              <span>SKILL GAPS</span>
              <strong>04</strong>
              <small>Recommended for improvement</small>
            </div>

          </div>

        </section>


        {/* ================= TECHNICAL SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                TECHNICAL SKILLS
              </p>

              <h2>
                Programming & development
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>C++</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <small>
                82% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>JavaScript</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "80%" }}
                ></div>
              </div>

              <small>
                80% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>React</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <small>
                82% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Node.js</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "61%" }}
                ></div>
              </div>

              <small>
                61% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= DATA & DATABASE ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                DATA & DATABASE
              </p>

              <h2>
                Data management skills
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>SQL</h3>
                <span>Needs Improvement</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "45%" }}
                ></div>
              </div>

              <small>
                45% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>MongoDB</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "58%" }}
                ></div>
              </div>

              <small>
                58% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= DSA ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                COMPUTER SCIENCE
              </p>

              <h2>
                Problem solving & DSA
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Data Structures</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "65%" }}
                ></div>
              </div>

              <small>
                65% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Algorithms</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "60%" }}
                ></div>
              </div>

              <small>
                60% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= SOFT SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL SKILLS
              </p>

              <h2>
                Communication & collaboration
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Communication</h3>
                <span>Good</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "70%" }}
                ></div>
              </div>

              <small>
                70% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Teamwork</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>

              <small>
                78% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL GAPS
              </p>

              <h2>
                Skills you should improve
              </h2>
            </div>

          </div>


          <div className="student-gap-grid">

            <div className="student-gap-card">
              <strong>SQL</strong>
              <span>High Priority</span>
              <p>
                Improve database querying and data management
                fundamentals.
              </p>
            </div>


            <div className="student-gap-card">
              <strong>System Design</strong>
              <span>High Priority</span>
              <p>
                Develop understanding of scalable software
                architecture and system components.
              </p>
            </div>


            <div className="student-gap-card">
              <strong>Node.js</strong>
              <span>Medium Priority</span>
              <p>
                Strengthen backend development and API building
                skills.
              </p>
            </div>

          </div>

        </section>


        {/* ================= ASSESSMENT CTA ================= */}

        <section className="student-section">

          <div className="student-assessment-card">

            <div>

              <p className="student-label">
                READY TO UPDATE YOUR PROFILE?
              </p>

              <h2>
                Take a skill assessment
              </h2>

              <p>
                Answer a short set of questions and SkillBridge
                will help identify your strengths and areas
                where you can improve.
              </p>

            </div>

            <button>
              Start Assessment →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Skills;