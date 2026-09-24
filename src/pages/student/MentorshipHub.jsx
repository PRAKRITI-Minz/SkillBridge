import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function MentorshipHub() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              MENTORSHIP
            </p>

            <h1>
              Learn from <span>industry mentors.</span>
            </h1>

            <p className="student-header-description">
              Connect with professionals and faculty mentors
              who can guide your technical and career growth.
            </p>
          </div>

          <button className="student-primary-button">
            Find a Mentor →
          </button>

        </header>


        {/* ================= MENTORSHIP OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-stats">

            <div className="student-stat-card">
              <span>ACTIVE MENTORSHIPS</span>
              <strong>02</strong>
              <small>Currently connected</small>
            </div>

            <div className="student-stat-card">
              <span>SESSIONS</span>
              <strong>08</strong>
              <small>Completed sessions</small>
            </div>

            <div className="student-stat-card">
              <span>MENTORS</span>
              <strong>12</strong>
              <small>Available mentors</small>
            </div>

            <div className="student-stat-card">
              <span>GOAL PROGRESS</span>
              <strong>72%</strong>
              <small>Career development</small>
            </div>

          </div>

        </section>


        {/* ================= CURRENT MENTORS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MY MENTORS
              </p>

              <h2>
                Your current mentors
              </h2>
            </div>

            <button className="student-action">
              View All →
            </button>

          </div>


          <div className="student-mentor-grid">

            {/* Mentor 1 */}

            <div className="student-mentor-card">

              <div className="student-mentor-top">

                <div className="student-mentor-avatar">
                  AR
                </div>

                <span className="student-mentor-status">
                  ACTIVE
                </span>

              </div>

              <h3>
                Ananya Rao
              </h3>

              <p>
                Senior Software Engineer
              </p>

              <small>
                TechNova Solutions
              </small>

              <div className="student-tags">
                <span>React</span>
                <span>System Design</span>
              </div>

              <div className="student-mentor-footer">

                <span>
                  4 sessions completed
                </span>

                <button>
                  View →
                </button>

              </div>

            </div>


            {/* Mentor 2 */}

            <div className="student-mentor-card">

              <div className="student-mentor-top">

                <div className="student-mentor-avatar">
                  SK
                </div>

                <span className="student-mentor-status">
                  ACTIVE
                </span>

              </div>

              <h3>
                Dr. S. Kumar
              </h3>

              <p>
                Professor & Industry Mentor
              </p>

              <small>
                IIT (ISM) Dhanbad
              </small>

              <div className="student-tags">
                <span>Research</span>
                <span>Career</span>
              </div>

              <div className="student-mentor-footer">

                <span>
                  4 sessions completed
                </span>

                <button>
                  View →
                </button>

              </div>

            </div>

          </div>

        </section>


        {/* ================= FIND MENTORS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                RECOMMENDED MENTORS
              </p>

              <h2>
                Mentors matched to your goals
              </h2>
            </div>

          </div>


          <div className="student-mentor-list">


            {/* Mentor 1 */}

            <div className="student-mentor-list-row">

              <div className="student-mentor-avatar">
                RK
              </div>

              <div className="student-mentor-details">

                <h3>
                  Rahul Kapoor
                </h3>

                <p>
                  Engineering Manager · InnovateX Labs
                </p>

                <div className="student-tags">
                  <span>Backend</span>
                  <span>Node.js</span>
                  <span>Cloud</span>
                </div>

              </div>

              <div className="student-mentor-match">
                <strong>
                  92%
                </strong>

                <span>
                  Match
                </span>
              </div>

              <button>
                Request Mentorship
              </button>

            </div>


            {/* Mentor 2 */}

            <div className="student-mentor-list-row">

              <div className="student-mentor-avatar">
                NP
              </div>

              <div className="student-mentor-details">

                <h3>
                  Neha Patel
                </h3>

                <p>
                  Product Engineer · DataSphere Technologies
                </p>

                <div className="student-tags">
                  <span>Frontend</span>
                  <span>React</span>
                  <span>Career</span>
                </div>

              </div>

              <div className="student-mentor-match">
                <strong>
                  88%
                </strong>

                <span>
                  Match
                </span>
              </div>

              <button>
                Request Mentorship
              </button>

            </div>


            {/* Mentor 3 */}

            <div className="student-mentor-list-row">

              <div className="student-mentor-avatar">
                AM
              </div>

              <div className="student-mentor-details">

                <h3>
                  Amit Mehra
                </h3>

                <p>
                  Software Architect · CloudSphere Technologies
                </p>

                <div className="student-tags">
                  <span>System Design</span>
                  <span>DSA</span>
                  <span>Architecture</span>
                </div>

              </div>

              <div className="student-mentor-match">
                <strong>
                  84%
                </strong>

                <span>
                  Match
                </span>
              </div>

              <button>
                Request Mentorship
              </button>

            </div>

          </div>

        </section>


        {/* ================= UPCOMING SESSION ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                UPCOMING SESSION
              </p>

              <h2>
                Your next mentorship session
              </h2>
            </div>

          </div>


          <div className="student-mentorship-session">

            <div className="student-session-date">

              <strong>
                24
              </strong>

              <span>
                SEP
              </span>

            </div>


            <div className="student-session-info">

              <p className="student-label">
                CAREER GUIDANCE
              </p>

              <h3>
                Building a strong software engineering profile
              </h3>

              <p>
                With Ananya Rao · Senior Software Engineer
              </p>

              <div className="student-interview-details">

                <span>
                  5:00 PM
                </span>

                <span>
                  Online
                </span>

                <span>
                  45 Minutes
                </span>

              </div>

            </div>


            <button>
              Join Session →
            </button>

          </div>

        </section>


        {/* ================= MENTORSHIP GOALS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                DEVELOPMENT GOALS
              </p>

              <h2>
                Your mentorship goals
              </h2>
            </div>

            <button className="student-action">
              Add Goal +
            </button>

          </div>


          <div className="student-goal-grid">

            <div className="student-goal-card">

              <div className="student-goal-number">
                01
              </div>

              <h3>
                Improve System Design
              </h3>

              <p>
                Understand software architecture and scalable
                application design.
              </p>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "38%" }}
                ></div>
              </div>

              <span>
                38% complete
              </span>

            </div>


            <div className="student-goal-card">

              <div className="student-goal-number">
                02
              </div>

              <h3>
                Prepare for Interviews
              </h3>

              <p>
                Strengthen DSA, problem solving and technical
                interview skills.
              </p>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "64%" }}
                ></div>
              </div>

              <span>
                64% complete
              </span>

            </div>


            <div className="student-goal-card">

              <div className="student-goal-number">
                03
              </div>

              <h3>
                Build Industry Experience
              </h3>

              <p>
                Work on real-world projects and understand
                professional engineering workflows.
              </p>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "52%" }}
                ></div>
              </div>

              <span>
                52% complete
              </span>

            </div>

          </div>

        </section>


        {/* ================= REQUEST CTA ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                NEED GUIDANCE?
              </p>

              <h2>
                Find the right mentor for your career
              </h2>

              <p>
                SkillBridge can match you with industry
                professionals and faculty based on your skills,
                interests and career goals.
              </p>

            </div>

            <button>
              Explore Mentors →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default MentorshipHub;