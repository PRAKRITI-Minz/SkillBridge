import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function DigitalPortfolio() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              DIGITAL PORTFOLIO
            </p>

            <h1>
              Showcase your <span>journey.</span>
            </h1>

            <p className="student-header-description">
              Build a verified digital portfolio that brings together
              your skills, projects, certifications and achievements.
            </p>
          </div>

          <button className="student-primary-button">
            Preview Portfolio ↗
          </button>

        </header>


        {/* ================= PORTFOLIO OVERVIEW ================= */}

        <section className="student-section">

          <div className="student-portfolio-hero">

            <div className="student-large-avatar">
              SN
            </div>

            <div className="student-portfolio-intro">

              <p className="student-label">
                STUDENT PROFILE
              </p>

              <h2>
                Student Name
              </h2>

              <p>
                B.Tech Computer Science & Engineering
              </p>

              <span>
                IIT (ISM) Dhanbad
              </span>

              <div className="student-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>C++</span>
                <span>DSA</span>
              </div>

            </div>

            <div className="student-portfolio-completion">

              <strong>
                78%
              </strong>

              <span>
                Portfolio Complete
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>

            </div>

          </div>

        </section>


        {/* ================= PORTFOLIO STATS ================= */}

        <section className="student-section">

          <div className="student-stats">

            <div className="student-stat-card">
              <span>PROJECTS</span>
              <strong>04</strong>
              <small>Featured projects</small>
            </div>

            <div className="student-stat-card">
              <span>SKILLS</span>
              <strong>12</strong>
              <small>Verified & added</small>
            </div>

            <div className="student-stat-card">
              <span>CERTIFICATIONS</span>
              <strong>03</strong>
              <small>Verified credentials</small>
            </div>

            <div className="student-stat-card">
              <span>ACHIEVEMENTS</span>
              <strong>06</strong>
              <small>Academic & technical</small>
            </div>

          </div>

        </section>


        {/* ================= ABOUT ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ABOUT ME
              </p>

              <h2>
                Professional introduction
              </h2>
            </div>

            <button className="student-action">
              Edit →
            </button>

          </div>

          <div className="student-portfolio-about">

            <p>
              Computer Science student interested in software
              development, web technologies and problem solving.
              Currently building projects with React and Node.js
              while strengthening data structures and algorithms.
            </p>

          </div>

        </section>


        {/* ================= FEATURED PROJECTS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                FEATURED WORK
              </p>

              <h2>
                Projects
              </h2>
            </div>

            <button className="student-action">
              Add Project +
            </button>

          </div>


          <div className="student-portfolio-project-grid">

            <div className="student-portfolio-project-card">

              <div className="student-portfolio-project-top">
                <div className="student-card-icon">
                  ◈
                </div>

                <span>
                  FEATURED
                </span>
              </div>

              <h3>
                SkillBridge
              </h3>

              <p>
                Academia-industry collaboration platform for
                skill mapping, internships, placements and
                professional development.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>

              <button>
                View Project →
              </button>

            </div>


            <div className="student-portfolio-project-card">

              <div className="student-portfolio-project-top">
                <div className="student-card-icon">
                  ◇
                </div>

                <span>
                  PROJECT
                </span>
              </div>

              <h3>
                Portfolio Website
              </h3>

              <p>
                Personal portfolio website showcasing projects,
                technical skills, achievements and experience.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              <button>
                View Project →
              </button>

            </div>


            <div className="student-portfolio-project-card">

              <div className="student-portfolio-project-top">
                <div className="student-card-icon">
                  ◆
                </div>

                <span>
                  PROJECT
                </span>
              </div>

              <h3>
                Student Management System
              </h3>

              <p>
                Web application for managing student records,
                companies, CGPA information and placement data.
              </p>

              <div className="student-tags">
                <span>React</span>
                <span>Sanity</span>
                <span>JavaScript</span>
              </div>

              <button>
                View Project →
              </button>

            </div>

          </div>

        </section>


        {/* ================= VERIFIED SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                VERIFIED SKILLS
              </p>

              <h2>
                Technical proficiency
              </h2>
            </div>

            <button className="student-action">
              View All →
            </button>

          </div>


          <div className="student-portfolio-skills">

            <div className="student-portfolio-skill">

              <div>
                <strong>React</strong>
                <span>Frontend Development</span>
              </div>

              <div className="student-skill-bar">
                <div
                  style={{ width: "82%" }}
                ></div>
              </div>

              <strong>82%</strong>

            </div>


            <div className="student-portfolio-skill">

              <div>
                <strong>JavaScript</strong>
                <span>Programming</span>
              </div>

              <div className="student-skill-bar">
                <div
                  style={{ width: "80%" }}
                ></div>
              </div>

              <strong>80%</strong>

            </div>


            <div className="student-portfolio-skill">

              <div>
                <strong>C++</strong>
                <span>Programming & DSA</span>
              </div>

              <div className="student-skill-bar">
                <div
                  style={{ width: "82%" }}
                ></div>
              </div>

              <strong>82%</strong>

            </div>


            <div className="student-portfolio-skill">

              <div>
                <strong>Node.js</strong>
                <span>Backend Development</span>
              </div>

              <div className="student-skill-bar">
                <div
                  style={{ width: "61%" }}
                ></div>
              </div>

              <strong>61%</strong>

            </div>

          </div>

        </section>


        {/* ================= CERTIFICATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CREDENTIALS
              </p>

              <h2>
                Certifications
              </h2>
            </div>

            <button className="student-action">
              Add Certification +
            </button>

          </div>


          <div className="student-portfolio-certifications">

            <div className="student-portfolio-certification">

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
                  Verified credential
                </small>
              </div>

              <span>
                VERIFIED
              </span>

            </div>


            <div className="student-portfolio-certification">

              <div className="student-certification-icon">
                ✓
              </div>

              <div>
                <h3>
                  JavaScript Development
                </h3>

                <p>
                  Programming Certification
                </p>

                <small>
                  Verified credential
                </small>
              </div>

              <span>
                VERIFIED
              </span>

            </div>

          </div>

        </section>


        {/* ================= ACHIEVEMENTS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ACHIEVEMENTS
              </p>

              <h2>
                Highlights
              </h2>
            </div>

            <button className="student-action">
              Add Achievement +
            </button>

          </div>


          <div className="student-achievement-grid">

            <div className="student-achievement-card">
              <span>01</span>
              <h3>Hackathon Participant</h3>
              <p>
                Participated in a national-level innovation
                challenge.
              </p>
            </div>

            <div className="student-achievement-card">
              <span>02</span>
              <h3>DSA Progress</h3>
              <p>
                Completed core data structures including arrays,
                stacks, queues and linked lists.
              </p>
            </div>

            <div className="student-achievement-card">
              <span>03</span>
              <h3>Project Builder</h3>
              <p>
                Built multiple web development projects using
                modern technologies.
              </p>
            </div>

          </div>

        </section>


        {/* ================= PROFESSIONAL LINKS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CONNECT
              </p>

              <h2>
                Professional presence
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


        {/* ================= PORTFOLIO ACTION ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                SHARE YOUR PROFILE
              </p>

              <h2>
                Make your skills visible to industry
              </h2>

              <p>
                Your digital portfolio can be shared with
                companies, mentors and academic collaborators
                through SkillBridge.
              </p>

            </div>

            <button>
              Share Portfolio ↗
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default DigitalPortfolio;