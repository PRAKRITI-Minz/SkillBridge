import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function LiveProjectWorkspace() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              LIVE PROJECTS
            </p>

            <h1>
              Build with <span>industry.</span>
            </h1>

            <p className="student-header-description">
              Work on real-world projects, collaborate with
              industry mentors and build practical experience.
            </p>
          </div>

          <button className="student-primary-button">
            Explore Projects →
          </button>

        </header>


        {/* ================= PROJECT OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-stats">

            <div className="student-stat-card">
              <span>ACTIVE PROJECTS</span>
              <strong>02</strong>
              <small>Currently working on</small>
            </div>

            <div className="student-stat-card">
              <span>COMPLETED</span>
              <strong>03</strong>
              <small>Projects completed</small>
            </div>

            <div className="student-stat-card">
              <span>TEAM MEMBERS</span>
              <strong>08</strong>
              <small>Across your projects</small>
            </div>

            <div className="student-stat-card">
              <span>PROJECT HOURS</span>
              <strong>64</strong>
              <small>Hours contributed</small>
            </div>

          </div>

        </section>


        {/* ================= ACTIVE PROJECT ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ACTIVE PROJECT
              </p>

              <h2>
                Your current project
              </h2>
            </div>

            <span className="student-project-status">
              IN PROGRESS
            </span>

          </div>


          <div className="student-live-project-card">

            <div className="student-live-project-top">

              <div className="student-card-icon">
                ◈
              </div>

              <div>

                <p className="student-label">
                  INDUSTRY PROJECT
                </p>

                <h2>
                  Campus Career Intelligence Platform
                </h2>

                <p>
                  InnovateX Labs · 6 Week Project
                </p>

              </div>

            </div>


            <div className="student-live-project-description">

              <p>
                Build a platform that analyzes student skills,
                identifies career gaps and recommends relevant
                learning and internship opportunities.
              </p>

            </div>


            <div className="student-project-meta">

              <div>
                <span>ROLE</span>
                <strong>Frontend Developer</strong>
              </div>

              <div>
                <span>DEADLINE</span>
                <strong>28 Oct 2026</strong>
              </div>

              <div>
                <span>TEAM</span>
                <strong>04 Members</strong>
              </div>

              <div>
                <span>MENTOR</span>
                <strong>Ananya Rao</strong>
              </div>

            </div>


            <div className="student-project-progress">

              <div className="student-project-progress-header">

                <span>
                  Project Progress
                </span>

                <strong>
                  64%
                </strong>

              </div>

              <div className="student-progress">

                <div
                  className="student-progress-fill"
                  style={{ width: "64%" }}
                ></div>

              </div>

            </div>


            <div className="student-live-project-actions">

              <button>
                Open Workspace →
              </button>

              <button className="student-secondary-button">
                View Project Details
              </button>

            </div>

          </div>

        </section>


        {/* ================= TASKS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROJECT TASKS
              </p>

              <h2>
                Your tasks
              </h2>
            </div>

            <button className="student-action">
              View All →
            </button>

          </div>


          <div className="student-task-list">

            <div className="student-task-row">

              <div className="student-task-check completed">
                ✓
              </div>

              <div>
                <strong>
                  Set up project repository
                </strong>

                <p>
                  Initialize React project and Git workflow.
                </p>
              </div>

              <span className="student-task-completed">
                Completed
              </span>

            </div>


            <div className="student-task-row">

              <div className="student-task-check completed">
                ✓
              </div>

              <div>
                <strong>
                  Build student profile interface
                </strong>

                <p>
                  Create responsive profile and skill sections.
                </p>
              </div>

              <span className="student-task-completed">
                Completed
              </span>

            </div>


            <div className="student-task-row">

              <div className="student-task-check">
                03
              </div>

              <div>
                <strong>
                  Implement skill matching interface
                </strong>

                <p>
                  Connect student skills with recommended roles.
                </p>
              </div>

              <span className="student-task-progress">
                In Progress
              </span>

            </div>


            <div className="student-task-row">

              <div className="student-task-check">
                04
              </div>

              <div>
                <strong>
                  Integrate recommendation API
                </strong>

                <p>
                  Connect the frontend with the matching service.
                </p>
              </div>

              <span className="student-task-upcoming">
                Upcoming
              </span>

            </div>


            <div className="student-task-row">

              <div className="student-task-check">
                05
              </div>

              <div>
                <strong>
                  Final testing and deployment
                </strong>

                <p>
                  Test the complete workflow and deploy the project.
                </p>
              </div>

              <span className="student-task-upcoming">
                Upcoming
              </span>

            </div>

          </div>

        </section>


        {/* ================= TEAM ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROJECT TEAM
              </p>

              <h2>
                Collaborators
              </h2>
            </div>

            <button className="student-action">
              View Team →
            </button>

          </div>


          <div className="student-project-team">

            <div className="student-team-member">

              <div className="student-mentor-avatar">
                SN
              </div>

              <div>
                <strong>
                  Student Name
                </strong>

                <span>
                  Frontend Developer
                </span>
              </div>

              <span className="student-team-role">
                YOU
              </span>

            </div>


            <div className="student-team-member">

              <div className="student-mentor-avatar">
                AK
              </div>

              <div>
                <strong>
                  Aditya Kumar
                </strong>

                <span>
                  Backend Developer
                </span>
              </div>

            </div>


            <div className="student-team-member">

              <div className="student-mentor-avatar">
                PS
              </div>

              <div>
                <strong>
                  Priya Sharma
                </strong>

                <span>
                  UI/UX Designer
                </span>
              </div>

            </div>


            <div className="student-team-member">

              <div className="student-mentor-avatar">
                RM
              </div>

              <div>
                <strong>
                  Rohan Mehta
                </strong>

                <span>
                  Backend & API
                </span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= MENTOR FEEDBACK ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MENTOR FEEDBACK
              </p>

              <h2>
                Latest feedback
              </h2>
            </div>

          </div>


          <div className="student-feedback-card">

            <div className="student-mentor-avatar">
              AR
            </div>

            <div>

              <div className="student-feedback-header">

                <strong>
                  Ananya Rao
                </strong>

                <span>
                  16 Sep 2026
                </span>

              </div>

              <p>
                Good progress on the frontend implementation.
                Focus next on improving component structure and
                connecting the skill-matching workflow with the
                backend API.
              </p>

            </div>

          </div>

        </section>


        {/* ================= AVAILABLE PROJECTS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                EXPLORE
              </p>

              <h2>
                More industry projects
              </h2>
            </div>

            <button className="student-action">
              Browse All →
            </button>

          </div>


          <div className="student-live-project-grid">

            <div className="student-live-project-small">

              <span>
                OPEN
              </span>

              <h3>
                AI-Based Student Analytics
              </h3>

              <p>
                DataSphere Technologies
              </p>

              <div className="student-tags">
                <span>Python</span>
                <span>Analytics</span>
              </div>

              <button>
                View Project →
              </button>

            </div>


            <div className="student-live-project-small">

              <span>
                OPEN
              </span>

              <h3>
                Healthcare Digital Platform
              </h3>

              <p>
                HealthTech Innovations
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>Node.js</span>
              </div>

              <button>
                View Project →
              </button>

            </div>


            <div className="student-live-project-small">

              <span>
                OPEN
              </span>

              <h3>
                Cloud Monitoring Dashboard
              </h3>

              <p>
                CloudSphere Technologies
              </p>

              <div className="student-tags">
                <span>AWS</span>
                <span>DevOps</span>
              </div>

              <button>
                View Project →
              </button>

            </div>

          </div>

        </section>


        {/* ================= CTA ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                BUILD REAL EXPERIENCE
              </p>

              <h2>
                Turn your skills into industry experience
              </h2>

              <p>
                Join live projects, collaborate with professionals
                and build work that can strengthen your portfolio.
              </p>

            </div>

            <button>
              Explore Projects →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default LiveProjectWorkspace;