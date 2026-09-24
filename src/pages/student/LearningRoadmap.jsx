import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function LearningRoadmap() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              LEARNING ROADMAP
            </p>

            <h1>
              Your personalized <span>learning path.</span>
            </h1>

            <p className="student-header-description">
              Follow a structured roadmap based on your current
              skills, career goals and identified skill gaps.
            </p>
          </div>

        </header>


        {/* ================= ROADMAP SUMMARY ================= */}

        <section className="student-section">

          <div className="student-learning-summary">

            <div>
              <p className="student-label">
                CURRENT GOAL
              </p>

              <h2>
                Become a Full Stack Developer
              </h2>

              <p>
                Your roadmap is designed around your current
                frontend foundation and the skills required for
                full-stack development.
              </p>
            </div>

            <div className="student-learning-progress">

              <strong>
                42%
              </strong>

              <span>
                Roadmap Complete
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "42%" }}
                ></div>
              </div>

            </div>

          </div>

        </section>


        {/* ================= CURRENT LEARNING ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CONTINUE LEARNING
              </p>

              <h2>
                Pick up where you left off
              </h2>
            </div>

          </div>


          <div className="student-current-learning">

            <div className="student-learning-icon">
              ◈
            </div>

            <div className="student-learning-info">

              <span className="student-learning-status">
                CURRENT MODULE
              </span>

              <h3>
                Node.js & Backend Development
              </h3>

              <p>
                Learn how to build APIs, handle requests,
                manage authentication and create backend
                services.
              </p>

              <div className="student-learning-meta">
                <span>Intermediate</span>
                <span>6 Weeks</span>
                <span>18 Modules</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "35%" }}
                ></div>
              </div>

              <small>
                35% completed
              </small>

            </div>

            <button>
              Continue →
            </button>

          </div>

        </section>


        {/* ================= ROADMAP ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                YOUR ROADMAP
              </p>

              <h2>
                Full Stack Development
              </h2>
            </div>

          </div>


          <div className="student-learning-roadmap">


            {/* ================= STEP 1 ================= */}

            <div className="student-learning-step completed">

              <div className="student-step-number">
                ✓
              </div>

              <div className="student-step-content">

                <span>
                  COMPLETED
                </span>

                <h3>
                  Frontend Fundamentals
                </h3>

                <p>
                  HTML, CSS, JavaScript, responsive design
                  and web development fundamentals.
                </p>

                <div className="student-tags">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>

              </div>

            </div>


            {/* ================= STEP 2 ================= */}

            <div className="student-learning-step current">

              <div className="student-step-number">
                02
              </div>

              <div className="student-step-content">

                <span>
                  CURRENT
                </span>

                <h3>
                  React Development
                </h3>

                <p>
                  Components, state management, routing,
                  APIs and modern React development.
                </p>

                <div className="student-tags">
                  <span>React</span>
                  <span>React Router</span>
                  <span>APIs</span>
                </div>

                <button>
                  Continue Learning →
                </button>

              </div>

            </div>


            {/* ================= STEP 3 ================= */}

            <div className="student-learning-step">

              <div className="student-step-number">
                03
              </div>

              <div className="student-step-content">

                <span>
                  NEXT
                </span>

                <h3>
                  Backend Development
                </h3>

                <p>
                  Node.js, Express, REST APIs, authentication
                  and server-side development.
                </p>

                <div className="student-tags">
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>REST API</span>
                </div>

              </div>

            </div>


            {/* ================= STEP 4 ================= */}

            <div className="student-learning-step">

              <div className="student-step-number">
                04
              </div>

              <div className="student-step-content">

                <span>
                  UPCOMING
                </span>

                <h3>
                  Databases
                </h3>

                <p>
                  SQL, MongoDB, database design, queries and
                  data management.
                </p>

                <div className="student-tags">
                  <span>SQL</span>
                  <span>MongoDB</span>
                  <span>Database Design</span>
                </div>

              </div>

            </div>


            {/* ================= STEP 5 ================= */}

            <div className="student-learning-step">

              <div className="student-step-number">
                05
              </div>

              <div className="student-step-content">

                <span>
                  UPCOMING
                </span>

                <h3>
                  System Design
                </h3>

                <p>
                  Learn scalability, architecture, distributed
                  systems and real-world system design concepts.
                </p>

                <div className="student-tags">
                  <span>Architecture</span>
                  <span>Scalability</span>
                  <span>System Design</span>
                </div>

              </div>

            </div>


            {/* ================= STEP 6 ================= */}

            <div className="student-learning-step">

              <div className="student-step-number">
                06
              </div>

              <div className="student-step-content">

                <span>
                  FINAL STAGE
                </span>

                <h3>
                  Industry Projects
                </h3>

                <p>
                  Build real-world projects and strengthen your
                  portfolio for internships and placements.
                </p>

                <div className="student-tags">
                  <span>Projects</span>
                  <span>GitHub</span>
                  <span>Portfolio</span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= RECOMMENDED COURSES ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                RECOMMENDED LEARNING
              </p>

              <h2>
                Courses selected for your skill gaps
              </h2>
            </div>

            <button className="student-action">
              View All →
            </button>

          </div>


          <div className="student-course-grid">

            <div className="student-course-card">

              <div className="student-card-icon">
                ◈
              </div>

              <span className="student-course-level">
                HIGH PRIORITY
              </span>

              <h3>
                SQL & Database Fundamentals
              </h3>

              <p>
                Strengthen your database knowledge and improve
                your SQL proficiency.
              </p>

              <div className="student-learning-meta">
                <span>4 Weeks</span>
                <span>Beginner</span>
              </div>

              <button>
                Start Course →
              </button>

            </div>


            <div className="student-course-card">

              <div className="student-card-icon">
                ◇
              </div>

              <span className="student-course-level">
                HIGH PRIORITY
              </span>

              <h3>
                Backend with Node.js
              </h3>

              <p>
                Learn backend architecture, APIs and
                authentication using Node.js.
              </p>

              <div className="student-learning-meta">
                <span>6 Weeks</span>
                <span>Intermediate</span>
              </div>

              <button>
                Start Course →
              </button>

            </div>


            <div className="student-course-card">

              <div className="student-card-icon">
                ▣
              </div>

              <span className="student-course-level">
                MEDIUM PRIORITY
              </span>

              <h3>
                Introduction to System Design
              </h3>

              <p>
                Understand system architecture and scalability
                concepts used in real-world applications.
              </p>

              <div className="student-learning-meta">
                <span>5 Weeks</span>
                <span>Intermediate</span>
              </div>

              <button>
                Start Course →
              </button>

            </div>

          </div>

        </section>


        {/* ================= CERTIFICATION ================= */}

        <section className="student-section">

          <div className="student-certification-banner">

            <div>

              <p className="student-label">
                COMPLETE YOUR ROADMAP
              </p>

              <h2>
                Earn verified certifications
              </h2>

              <p>
                Complete recommended learning programs and add
                verified certifications to your SkillBridge profile.
              </p>

            </div>

            <button>
              Explore Certifications →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default LearningRoadmap;