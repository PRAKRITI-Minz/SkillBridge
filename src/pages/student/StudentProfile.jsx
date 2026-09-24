import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function StudentProfile() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              STUDENT PROFILE
            </p>

            <h1>
              Your academic <span>profile.</span>
            </h1>

            <p className="student-header-description">
              Manage your academic details, skills, projects and
              professional information in one place.
            </p>
          </div>

        </header>


        {/* ================= PROFILE CARD ================= */}

        <section className="student-section">

          <div className="student-profile-card">

            <div className="student-profile-main">

              <div className="student-large-avatar">
                S
              </div>

              <div>
                <h2>
                  Student Name
                </h2>

                <p>
                  Computer Science & Engineering
                </p>

                <span>
                  B.Tech • 2nd Year
                </span>
              </div>

            </div>

            <button className="student-profile-edit">
              Edit Profile
            </button>

          </div>

        </section>


        {/* ================= BASIC INFORMATION ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                BASIC INFORMATION
              </p>

              <h2>
                Academic details
              </h2>
            </div>

          </div>


          <div className="student-info-grid">

            <div className="student-info-card">
              <span>FULL NAME</span>
              <strong>Student Name</strong>
            </div>

            <div className="student-info-card">
              <span>BRANCH</span>
              <strong>Computer Science & Engineering</strong>
            </div>

            <div className="student-info-card">
              <span>YEAR</span>
              <strong>2nd Year</strong>
            </div>

            <div className="student-info-card">
              <span>CGPA</span>
              <strong>7.82</strong>
            </div>

            <div className="student-info-card">
              <span>EMAIL</span>
              <strong>student@skillbridge.com</strong>
            </div>

            <div className="student-info-card">
              <span>INSTITUTION</span>
              <strong>IIT (ISM) Dhanbad</strong>
            </div>

          </div>

        </section>


        {/* ================= SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILLS
              </p>

              <h2>
                Your technical skills
              </h2>
            </div>

            <button className="student-action">
              Manage Skills →
            </button>

          </div>


          <div className="student-profile-tags">

            <span>React</span>
            <span>JavaScript</span>
            <span>C++</span>
            <span>Data Structures</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Node.js</span>
            <span>Git</span>

          </div>

        </section>


        {/* ================= PROJECTS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROJECTS
              </p>

              <h2>
                Your projects
              </h2>
            </div>

            <button className="student-action">
              Add Project +
            </button>

          </div>


          <div className="student-project-grid">

            <div className="student-project-card">

              <div className="student-card-icon">
                ◈
              </div>

              <h3>
                SkillBridge
              </h3>

              <p>
                Academia-industry collaboration platform for
                skill mapping, internships and placements.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>

            </div>


            <div className="student-project-card">

              <div className="student-card-icon">
                ◇
              </div>

              <h3>
                Portfolio Project
              </h3>

              <p>
                A web application showcasing projects,
                technical skills and achievements.
              </p>

              <div className="student-tags">
                <span>JavaScript</span>
                <span>React</span>
                <span>CSS</span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= CERTIFICATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CERTIFICATIONS
              </p>

              <h2>
                Your certifications
              </h2>
            </div>

            <button className="student-action">
              Add Certification +
            </button>

          </div>


          <div className="student-certification-card">

            <div className="student-certification-icon">
              ✓
            </div>

            <div>
              <h3>
                React Development
              </h3>

              <p>
                Web Development Certification
              </p>

              <small>
                Issued by SkillBridge Learning
              </small>
            </div>

          </div>

        </section>


        {/* ================= PROFESSIONAL LINKS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL PRESENCE
              </p>

              <h2>
                Your professional links
              </h2>
            </div>

          </div>


          <div className="student-links-grid">

            <div className="student-link-card">
              <span>GitHub</span>
              <strong>github.com/student</strong>
            </div>

            <div className="student-link-card">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/student</strong>
            </div>

            <div className="student-link-card">
              <span>Resume</span>
              <strong>View Resume →</strong>
            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default StudentProfile;