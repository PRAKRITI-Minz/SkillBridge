import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function ApplicationTracker() {
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              APPLICATIONS
            </p>

            <h1>
              Track your <span>applications.</span>
            </h1>

            <p className="student-header-description">
              Keep track of your internship and placement
              applications from submission to final outcome.
            </p>
          </div>

        </header>


        {/* ================= APPLICATION SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                APPLICATION OVERVIEW
              </p>

              <h2>
                Your application activity
              </h2>
            </div>

          </div>


          <div className="student-stats">

            <div className="student-stat-card">
              <span>TOTAL APPLICATIONS</span>
              <strong>12</strong>
              <small>Internships & jobs</small>
            </div>

            <div className="student-stat-card">
              <span>UNDER REVIEW</span>
              <strong>04</strong>
              <small>Awaiting employer response</small>
            </div>

            <div className="student-stat-card">
              <span>SHORTLISTED</span>
              <strong>03</strong>
              <small>Moved to next stage</small>
            </div>

            <div className="student-stat-card">
              <span>INTERVIEWS</span>
              <strong>02</strong>
              <small>Upcoming interviews</small>
            </div>

          </div>

        </section>


        {/* ================= APPLICATION FILTERS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                MY APPLICATIONS
              </p>

              <h2>
                Track application status
              </h2>
            </div>

            <button className="student-action">
              All Applications ▾
            </button>

          </div>


          <div className="student-applications">


            {/* ================= APPLICATION 1 ================= */}

            <div className="student-application-row">

              <div className="student-application-company">

                <div className="student-card-icon">
                  ◇
                </div>

                <div>
                  <strong>
                    Frontend Developer Intern
                  </strong>

                  <small>
                    TechNova Solutions
                  </small>
                </div>

              </div>

              <div className="student-application-info">

                <span>
                  Applied on 12 Sep 2026
                </span>

                <span>
                  87% Match
                </span>

              </div>

              <span className="student-status review">
                Under Review
              </span>

              <button className="student-application-view">
                View →
              </button>

            </div>


            {/* ================= APPLICATION 2 ================= */}

            <div className="student-application-row">

              <div className="student-application-company">

                <div className="student-card-icon">
                  ◈
                </div>

                <div>
                  <strong>
                    Full Stack Development Intern
                  </strong>

                  <small>
                    InnovateX Labs
                  </small>
                </div>

              </div>

              <div className="student-application-info">

                <span>
                  Applied on 08 Sep 2026
                </span>

                <span>
                  81% Match
                </span>

              </div>

              <span className="student-status shortlisted">
                Shortlisted
              </span>

              <button className="student-application-view">
                View →
              </button>

            </div>


            {/* ================= APPLICATION 3 ================= */}

            <div className="student-application-row">

              <div className="student-application-company">

                <div className="student-card-icon">
                  ▣
                </div>

                <div>
                  <strong>
                    Software Developer Intern
                  </strong>

                  <small>
                    DataSphere Technologies
                  </small>
                </div>

              </div>

              <div className="student-application-info">

                <span>
                  Applied on 05 Sep 2026
                </span>

                <span>
                  74% Match
                </span>

              </div>

              <span className="student-status applied">
                Applied
              </span>

              <button className="student-application-view">
                View →
              </button>

            </div>


            {/* ================= APPLICATION 4 ================= */}

            <div className="student-application-row">

              <div className="student-application-company">

                <div className="student-card-icon">
                  ◇
                </div>

                <div>
                  <strong>
                    Backend Developer Intern
                  </strong>

                  <small>
                    CloudSphere Technologies
                  </small>
                </div>

              </div>

              <div className="student-application-info">

                <span>
                  Applied on 02 Sep 2026
                </span>

                <span>
                  69% Match
                </span>

              </div>

              <span className="student-status shortlisted">
                Interview
              </span>

              <button className="student-application-view">
                View →
              </button>

            </div>


            {/* ================= APPLICATION 5 ================= */}

            <div className="student-application-row">

              <div className="student-application-company">

                <div className="student-card-icon">
                  ◈
                </div>

                <div>
                  <strong>
                    Web Developer Intern
                  </strong>

                  <small>
                    DigitalWorks Labs
                  </small>
                </div>

              </div>

              <div className="student-application-info">

                <span>
                  Applied on 28 Aug 2026
                </span>

                <span>
                  63% Match
                </span>

              </div>

              <span className="student-status applied">
                Applied
              </span>

              <button className="student-application-view">
                View →
              </button>

            </div>

          </div>

        </section>


        {/* ================= APPLICATION TIMELINE ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                APPLICATION TIMELINE
              </p>

              <h2>
                Recent application activity
              </h2>
            </div>

          </div>


          <div className="student-application-timeline">

            <div className="student-timeline-item">

              <div className="student-timeline-dot">
                ✓
              </div>

              <div>
                <strong>
                  Application submitted
                </strong>

                <p>
                  Frontend Developer Intern — TechNova Solutions
                </p>

                <small>
                  12 Sep 2026
                </small>
              </div>

            </div>


            <div className="student-timeline-item">

              <div className="student-timeline-dot">
                ✓
              </div>

              <div>
                <strong>
                  Application shortlisted
                </strong>

                <p>
                  Full Stack Development Intern — InnovateX Labs
                </p>

                <small>
                  11 Sep 2026
                </small>
              </div>

            </div>


            <div className="student-timeline-item">

              <div className="student-timeline-dot">
                ✓
              </div>

              <div>
                <strong>
                  Interview scheduled
                </strong>

                <p>
                  Backend Developer Intern — CloudSphere Technologies
                </p>

                <small>
                  10 Sep 2026
                </small>
              </div>

            </div>

          </div>

        </section>


        {/* ================= UPCOMING INTERVIEW ================= */}

        <section className="student-section">

          <div className="student-interview-card">

            <div>

              <p className="student-label">
                UPCOMING INTERVIEW
              </p>

              <h2>
                Backend Developer Intern
              </h2>

              <p>
                CloudSphere Technologies
              </p>

              <div className="student-interview-details">
                <span>
                  18 Sep 2026
                </span>

                <span>
                  11:00 AM
                </span>

                <span>
                  Online
                </span>
              </div>

            </div>

            <button>
              View Details →
            </button>

          </div>

        </section>


        {/* ================= APPLICATION INSIGHT ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                APPLICATION INSIGHT
              </p>

              <h2>
                Improve your profile to unlock more opportunities
              </h2>

              <p>
                Your current applications show strong frontend
                alignment. Improving backend, SQL and system design
                skills can expand your matching opportunities.
              </p>

            </div>

            <button>
              Improve Skills →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ApplicationTracker;