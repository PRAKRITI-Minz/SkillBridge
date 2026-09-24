import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function ResumeBuilder() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              RESUME BUILDER
            </p>

            <h1>
              Build your <span>professional resume.</span>
            </h1>

            <p className="student-header-description">
              Create a structured resume using the information
              already available in your SkillBridge profile.
            </p>
          </div>

        </header>


        {/* ================= RESUME STATUS ================= */}

        <section className="student-section">

          <div className="student-resume-status">

            <div>
              <p className="student-label">
                RESUME STATUS
              </p>

              <h2>
                Your resume is 78% complete
              </h2>

              <p>
                Add your projects, certifications and professional
                links to make your resume more complete.
              </p>
            </div>

            <div className="student-resume-progress">

              <strong>
                78%
              </strong>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>

            </div>

          </div>

        </section>


        {/* ================= PERSONAL DETAILS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PERSONAL DETAILS
              </p>

              <h2>
                Basic information
              </h2>
            </div>

            <button className="student-action">
              Edit →
            </button>

          </div>


          <div className="student-resume-form-grid">

            <div className="student-resume-field">
              <label>
                Full Name
              </label>

              <input
                type="text"
                value="Student Name"
                readOnly
              />
            </div>


            <div className="student-resume-field">
              <label>
                Email
              </label>

              <input
                type="email"
                value="student@skillbridge.com"
                readOnly
              />
            </div>


            <div className="student-resume-field">
              <label>
                Phone
              </label>

              <input
                type="text"
                value="+91 98765 43210"
                readOnly
              />
            </div>


            <div className="student-resume-field">
              <label>
                Location
              </label>

              <input
                type="text"
                value="Dhanbad, Jharkhand"
                readOnly
              />
            </div>

          </div>

        </section>


        {/* ================= EDUCATION ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                EDUCATION
              </p>

              <h2>
                Academic background
              </h2>
            </div>

            <button className="student-action">
              Add Education +
            </button>

          </div>


          <div className="student-resume-entry">

            <div className="student-resume-entry-icon">
              ◆
            </div>

            <div>

              <h3>
                B.Tech — Computer Science & Engineering
              </h3>

              <p>
                IIT (ISM) Dhanbad
              </p>

              <span>
                2025 — Present
              </span>

            </div>

            <strong>
              7.82 CGPA
            </strong>

          </div>

        </section>


        {/* ================= EXPERIENCE ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                EXPERIENCE
              </p>

              <h2>
                Internships & experience
              </h2>
            </div>

            <button className="student-action">
              Add Experience +
            </button>

          </div>


          <div className="student-empty-resume">

            <div className="student-empty-icon">
              ◇
            </div>

            <h3>
              No experience added yet
            </h3>

            <p>
              Add internships, freelance work, volunteering or
              other relevant professional experience.
            </p>

            <button>
              Add Experience +
            </button>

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
                Featured projects
              </h2>
            </div>

            <button className="student-action">
              Add Project +
            </button>

          </div>


          <div className="student-resume-project-grid">

            <div className="student-resume-project">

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


            <div className="student-resume-project">

              <div className="student-card-icon">
                ◇
              </div>

              <h3>
                Portfolio Website
              </h3>

              <p>
                Personal portfolio showcasing technical projects,
                skills and achievements.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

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
                Technical skills
              </h2>
            </div>

            <button className="student-action">
              Manage Skills →
            </button>

          </div>


          <div className="student-profile-tags">

            <span>C++</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Data Structures</span>
            <span>Git</span>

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
                Certifications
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


        {/* ================= LINKS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL LINKS
              </p>

              <h2>
                GitHub & LinkedIn
              </h2>
            </div>

          </div>


          <div className="student-links-grid">

            <div className="student-link-card">
              <span>GitHub</span>
              <strong>
                github.com/student
              </strong>
            </div>


            <div className="student-link-card">
              <span>LinkedIn</span>
              <strong>
                linkedin.com/in/student
              </strong>
            </div>


            <div className="student-link-card">
              <span>Portfolio</span>
              <strong>
                portfolio.skillbridge.com
              </strong>
            </div>

          </div>

        </section>


        {/* ================= RESUME ACTION ================= */}

        <section className="student-section">

          <div className="student-resume-action">

            <div>

              <p className="student-label">
                READY TO EXPORT?
              </p>

              <h2>
                Your resume is ready to build
              </h2>

              <p>
                Generate a professional resume using the
                information stored in your SkillBridge profile.
              </p>

            </div>

            <button>
              Generate Resume →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ResumeBuilder;