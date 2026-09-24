import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function IndustryChallenges() {
  const challenges = [
    {
      title: "AI-Powered Healthcare Assistant",
      category: "Artificial Intelligence",
      type: "Innovation Challenge",
      participants: 86,
      submissions: 24,
      deadline: "15 Nov 2026",
      status: "Active",
    },
    {
      title: "Smart Campus Digital Platform",
      category: "Web Development",
      type: "Hackathon",
      participants: 124,
      submissions: 38,
      deadline: "22 Nov 2026",
      status: "Active",
    },
    {
      title: "Predictive Analytics for Industry",
      category: "Data Science",
      type: "Problem Challenge",
      participants: 64,
      submissions: 18,
      deadline: "28 Nov 2026",
      status: "Upcoming",
    },
    {
      title: "Cloud Cost Optimization",
      category: "Cloud Computing",
      type: "Technical Challenge",
      participants: 42,
      submissions: 11,
      deadline: "05 Dec 2026",
      status: "Draft",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">COLLABORATION</p>
            <h1>Industry Challenges</h1>
            <p>
              Publish real-world problems and innovation challenges that
              connect industry requirements with student talent.
            </p>
          </div>

          <button className="industry-primary-button">
            + Create Challenge
          </button>
        </header>

        {/* Challenge Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Active Challenges</p>
              <h2>12</h2>
              <small>Currently accepting submissions</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Participants</p>
              <h2>684</h2>
              <small>Students participating</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Submissions</p>
              <h2>186</h2>
              <small>Solutions submitted</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">♢</span>
            <div>
              <p>Collaborating Institutions</p>
              <h2>18</h2>
              <small>Academic partners involved</small>
            </div>
          </div>
        </section>

        {/* Challenge List */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">CHALLENGES</p>
              <h2>Your Industry Challenges</h2>
            </div>

            <button className="industry-view-button">
              Filter & Sort ↓
            </button>
          </div>

          <div className="industry-challenge-list">
            {challenges.map((challenge, index) => (
              <div
                className="industry-challenge-row"
                key={index}
              >
                <div className="industry-challenge-icon">
                  {challenge.title.charAt(0)}
                </div>

                <div className="industry-challenge-info">
                  <strong>{challenge.title}</strong>

                  <div className="industry-challenge-meta">
                    <span>{challenge.category}</span>
                    <span>{challenge.type}</span>
                  </div>
                </div>

                <div className="industry-challenge-detail">
                  <span>Participants</span>
                  <strong>{challenge.participants}</strong>
                </div>

                <div className="industry-challenge-detail">
                  <span>Submissions</span>
                  <strong>{challenge.submissions}</strong>
                </div>

                <div className="industry-challenge-detail">
                  <span>Deadline</span>
                  <strong>{challenge.deadline}</strong>
                </div>

                <span
                  className={`industry-status ${
                    challenge.status === "Active"
                      ? "active"
                      : challenge.status === "Upcoming"
                      ? "review"
                      : "draft"
                  }`}
                >
                  {challenge.status}
                </span>

                <button className="industry-candidate-button">
                  Manage
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge Types */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  CHALLENGE FORMATS
                </p>
                <h2>Engagement Models</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Innovation Challenges</span>
                <strong>04</strong>
              </div>

              <div>
                <span>Hackathons</span>
                <strong>03</strong>
              </div>

              <div>
                <span>Live Problem Statements</span>
                <strong>07</strong>
              </div>

              <div>
                <span>Technical Challenges</span>
                <strong>05</strong>
              </div>

              <div>
                <span>Research Challenges</span>
                <strong>02</strong>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  CHALLENGE IMPACT
                </p>
                <h2>Participation Insights</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Submission Completion</span>
                <strong>81%</strong>
              </div>

              <div>
                <span>Student Participation</span>
                <strong>684</strong>
              </div>

              <div>
                <span>Institutions Reached</span>
                <strong>18</strong>
              </div>

              <div>
                <span>Projects Selected</span>
                <strong>42</strong>
              </div>

              <div>
                <span>Industry Mentors</span>
                <strong>27</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge Creation */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                CREATE COLLABORATION
              </p>
              <h2>Build a New Challenge</h2>
            </div>
          </div>

          <div className="industry-challenge-options">
            <div>
              <span>◆</span>
              <strong>Problem Statement</strong>
              <p>
                Publish a real-world industry problem for students to
                solve.
              </p>
            </div>

            <div>
              <span>◇</span>
              <strong>Hackathon</strong>
              <p>
                Organize time-bound technical competitions and solution
                sprints.
              </p>
            </div>

            <div>
              <span>◈</span>
              <strong>Innovation Challenge</strong>
              <p>
                Invite innovative ideas around a specific industry
                requirement.
              </p>
            </div>

            <div>
              <span>♢</span>
              <strong>Research Challenge</strong>
              <p>
                Connect academic researchers with industry research
                problems.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default IndustryChallenges;