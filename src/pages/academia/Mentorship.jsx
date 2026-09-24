import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function Mentorship() {
  const mentors = [
    {
      name: "Dr. Ananya Mehta",
      role: "AI & Machine Learning",
      organization: "TechNova Solutions",
      expertise: ["AI", "Machine Learning", "Research"],
      sessions: 18,
      status: "Available",
    },
    {
      name: "Rahul Verma",
      role: "Cloud & DevOps",
      organization: "Infosys",
      expertise: ["Cloud", "DevOps", "Architecture"],
      sessions: 24,
      status: "Available",
    },
    {
      name: "Dr. Priya Nair",
      role: "Healthcare Technology",
      organization: "AWS Healthcare",
      expertise: ["Healthcare", "Data Science", "Digital Health"],
      sessions: 15,
      status: "Busy",
    },
  ];

  const upcomingSessions = [
    {
      title: "AI Research Collaboration",
      mentor: "Dr. Ananya Mehta",
      date: "24 Sep 2026",
      time: "11:00 AM",
      type: "Research",
    },
    {
      title: "Cloud Architecture Guidance",
      mentor: "Rahul Verma",
      date: "27 Sep 2026",
      time: "03:00 PM",
      type: "Technical",
    },
    {
      title: "Healthcare Innovation Discussion",
      mentor: "Dr. Priya Nair",
      date: "30 Sep 2026",
      time: "02:00 PM",
      type: "Industry",
    },
  ];

  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <span className="academia-eyebrow">
              ACADEMIA PORTAL
            </span>

            <h1>Mentorship</h1>

            <p>
              Connect with industry experts, researchers and
              academic professionals for meaningful guidance.
            </p>
          </div>

          <div className="academia-header-profile">
            <div className="academia-avatar">
              RS
            </div>

            <div>
              <strong>Dr. Rahul Sharma</strong>
              <span>Associate Professor</span>
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="academia-stats-grid">

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>
            <div>
              <span>Active Mentors</span>
              <strong>08</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>
            <div>
              <span>Sessions Completed</span>
              <strong>57</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◇</div>
            <div>
              <span>Research Mentorships</span>
              <strong>14</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">↗</div>
            <div>
              <span>Industry Connections</span>
              <strong>11</strong>
            </div>
          </div>

        </section>

        {/* Find Mentor */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                EXPERT NETWORK
              </span>

              <h2>Find a Mentor</h2>
            </div>

            <button className="academia-outline-button">
              View All Mentors
            </button>
          </div>

          <div className="academia-mentor-grid">

            {mentors.map((mentor) => (
              <div
                className="academia-mentor-card"
                key={mentor.name}
              >

                <div className="academia-mentor-top">

                  <div className="academia-mentor-avatar">
                    {mentor.name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")}
                  </div>

                  <div className="academia-mentor-info">
                    <h3>{mentor.name}</h3>
                    <span>{mentor.role}</span>
                    <small>{mentor.organization}</small>
                  </div>

                </div>

                <div className="academia-mentor-tags">
                  {mentor.expertise.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="academia-mentor-details">
                  <div>
                    <span>Sessions</span>
                    <strong>{mentor.sessions}</strong>
                  </div>

                  <div>
                    <span>Status</span>

                    <strong
                      className={
                        mentor.status === "Available"
                          ? "mentor-available"
                          : "mentor-busy"
                      }
                    >
                      {mentor.status}
                    </strong>
                  </div>
                </div>

                <button
                  className={
                    mentor.status === "Available"
                      ? "academia-primary-button"
                      : "academia-disabled-button"
                  }
                  disabled={mentor.status !== "Available"}
                >
                  {mentor.status === "Available"
                    ? "Request Mentorship"
                    : "Currently Busy"}
                </button>

              </div>
            ))}

          </div>

        </section>

        {/* Upcoming Sessions */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                SCHEDULE
              </span>

              <h2>Upcoming Sessions</h2>
            </div>

            <button className="academia-outline-button">
              View Calendar
            </button>
          </div>

          <div className="academia-mentorship-sessions">

            {upcomingSessions.map((session) => (
              <div
                className="academia-mentorship-session"
                key={`${session.title}-${session.date}`}
              >

                <div className="academia-session-icon">
                  ◈
                </div>

                <div className="academia-session-main">
                  <h3>{session.title}</h3>
                  <span>
                    With {session.mentor}
                  </span>
                </div>

                <div className="academia-session-type">
                  {session.type}
                </div>

                <div className="academia-session-time">
                  <strong>{session.date}</strong>
                  <span>{session.time}</span>
                </div>

                <button className="academia-text-button">
                  View →
                </button>

              </div>
            ))}

          </div>

        </section>

        {/* Mentorship Programs */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                PROGRAMS
              </span>

              <h2>Mentorship Programs</h2>
            </div>
          </div>

          <div className="academia-mentorship-program-grid">

            <div className="academia-mentorship-program">
              <div className="academia-program-icon">
                ◆
              </div>

              <div>
                <h3>Industry Expert Connect</h3>
                <p>
                  One-to-one mentorship with industry professionals
                  for technology and career guidance.
                </p>
              </div>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-mentorship-program">
              <div className="academia-program-icon">
                ◇
              </div>

              <div>
                <h3>Research Mentorship</h3>
                <p>
                  Collaborate with experienced researchers on
                  publications, projects and innovation.
                </p>
              </div>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-mentorship-program">
              <div className="academia-program-icon">
                ◈
              </div>

              <div>
                <h3>Faculty Peer Network</h3>
                <p>
                  Exchange teaching practices, academic resources
                  and professional experiences with peers.
                </p>
              </div>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="academia-mentorship-cta">

          <div>
            <span className="academia-section-label">
              KNOWLEDGE EXCHANGE
            </span>

            <h2>
              Share your expertise with the next generation.
            </h2>

            <p>
              Become a mentor and help students, researchers and
              fellow academics grow through meaningful guidance.
            </p>
          </div>

          <button className="academia-primary-button">
            Become a Mentor →
          </button>

        </section>

      </main>
    </div>
  );
}

export default Mentorship;