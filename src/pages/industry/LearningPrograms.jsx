import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function LearningPrograms() {
  const programs = [
    {
      title: "Full Stack Development Bootcamp",
      type: "Training",
      mode: "Hybrid",
      duration: "8 Weeks",
      participants: 48,
      status: "Active",
    },
    {
      title: "Cloud Fundamentals Certification",
      type: "Certification",
      mode: "Online",
      duration: "6 Weeks",
      participants: 72,
      status: "Active",
    },
    {
      title: "Industry Ready React Workshop",
      type: "Workshop",
      mode: "Online",
      duration: "2 Days",
      participants: 96,
      status: "Upcoming",
    },
    {
      title: "Software Engineering Mentorship",
      type: "Mentorship",
      mode: "Hybrid",
      duration: "12 Weeks",
      participants: 24,
      status: "Active",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">SKILL DEVELOPMENT</p>
            <h1>Learning Programs</h1>
            <p>
              Create training, certification, workshops and mentorship
              programs to help students become industry-ready.
            </p>
          </div>

          <button className="industry-primary-button">
            + Create Program
          </button>
        </header>

        {/* Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Active Programs</p>
              <h2>18</h2>
              <small>Currently running</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Total Participants</p>
              <h2>642</h2>
              <small>Students enrolled</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Certifications</p>
              <h2>09</h2>
              <small>Programs offering certification</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">♢</span>
            <div>
              <p>Mentorship Programs</p>
              <h2>04</h2>
              <small>Industry mentors involved</small>
            </div>
          </div>
        </section>

        {/* Program List */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">PROGRAMS</p>
              <h2>Industry Learning Programs</h2>
            </div>

            <button className="industry-view-button">
              Filter & Sort ↓
            </button>
          </div>

          <div className="industry-learning-list">
            {programs.map((program, index) => (
              <div
                className="industry-learning-row"
                key={index}
              >
                <div className="industry-learning-icon">
                  {program.title.charAt(0)}
                </div>

                <div className="industry-learning-info">
                  <strong>{program.title}</strong>

                  <div className="industry-learning-meta">
                    <span>{program.type}</span>
                    <span>{program.mode}</span>
                    <span>{program.duration}</span>
                  </div>
                </div>

                <div className="industry-learning-detail">
                  <span>Participants</span>
                  <strong>{program.participants}</strong>
                </div>

                <span
                  className={`industry-status ${
                    program.status === "Active"
                      ? "active"
                      : "review"
                  }`}
                >
                  {program.status}
                </span>

                <button className="industry-candidate-button">
                  Manage
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Program Categories */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  PROGRAM CATEGORIES
                </p>
                <h2>Learning Formats</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Technical Training</span>
                <strong>08</strong>
              </div>

              <div>
                <span>Certification Programs</span>
                <strong>05</strong>
              </div>

              <div>
                <span>Workshops</span>
                <strong>06</strong>
              </div>

              <div>
                <span>Mentorship</span>
                <strong>04</strong>
              </div>

              <div>
                <span>Career Sessions</span>
                <strong>03</strong>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  LEARNING IMPACT
                </p>
                <h2>Program Insights</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Completion Rate</span>
                <strong>86%</strong>
              </div>

              <div>
                <span>Certification Rate</span>
                <strong>78%</strong>
              </div>

              <div>
                <span>Skill Improvement</span>
                <strong>82%</strong>
              </div>

              <div>
                <span>Student Satisfaction</span>
                <strong>91%</strong>
              </div>

              <div>
                <span>Industry Mentors</span>
                <strong>34</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Create Program Preview */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                PROGRAM DESIGN
              </p>
              <h2>Create Industry Learning</h2>
            </div>
          </div>

          <div className="industry-program-options">
            <div>
              <span>◆</span>
              <strong>Training</strong>
              <p>
                Build structured technical or professional training
                programs.
              </p>
            </div>

            <div>
              <span>◇</span>
              <strong>Certification</strong>
              <p>
                Offer verified certifications based on completed
                learning outcomes.
              </p>
            </div>

            <div>
              <span>◈</span>
              <strong>Workshop</strong>
              <p>
                Conduct focused technical and career-oriented
                workshops.
              </p>
            </div>

            <div>
              <span>♢</span>
              <strong>Mentorship</strong>
              <p>
                Connect students with industry professionals for
                long-term guidance.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LearningPrograms;