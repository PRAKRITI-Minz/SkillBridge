import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function Applications() {
  const applications = [
    {
      name: "Aarav Sharma",
      role: "Software Development Intern",
      branch: "CSE",
      cgpa: "8.72",
      skills: "React, Node.js, DSA",
      match: "94%",
      status: "Shortlisted",
      avatar: "A",
    },
    {
      name: "Priya Singh",
      role: "Data Analytics Intern",
      branch: "CSE",
      cgpa: "8.51",
      skills: "Python, SQL, Power BI",
      match: "91%",
      status: "Under Review",
      avatar: "P",
    },
    {
      name: "Rohan Verma",
      role: "Frontend Developer",
      branch: "IT",
      cgpa: "8.34",
      skills: "React, JavaScript, CSS",
      match: "88%",
      status: "Shortlisted",
      avatar: "R",
    },
    {
      name: "Ananya Das",
      role: "Software Development Intern",
      branch: "CSE",
      cgpa: "8.19",
      skills: "Java, Spring, SQL",
      match: "83%",
      status: "Under Review",
      avatar: "A",
    },
    {
      name: "Kunal Mehta",
      role: "Cloud Engineering Intern",
      branch: "CSE",
      cgpa: "7.96",
      skills: "AWS, Docker, Linux",
      match: "79%",
      status: "Rejected",
      avatar: "K",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">RECRUITMENT</p>
            <h1>Applications</h1>
            <p>
              Review candidates, compare skills and manage your recruitment
              pipeline.
            </p>
          </div>

          <button className="industry-view-button">
            Export Applications ↓
          </button>
        </header>

        {/* Application Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Total Applications</p>
              <h2>386</h2>
              <small>Across all opportunities</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Under Review</p>
              <h2>126</h2>
              <small>Awaiting screening</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Shortlisted</p>
              <h2>84</h2>
              <small>Moved to next stage</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">✓</span>
            <div>
              <p>Selected</p>
              <h2>24</h2>
              <small>Offers extended</small>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">CANDIDATES</p>
              <h2>Application Review</h2>
            </div>
          </div>

          <div className="industry-filter-row">
            <input
              type="text"
              placeholder="Search candidates..."
            />

            <select defaultValue="All Opportunities">
              <option>All Opportunities</option>
              <option>Software Development Intern</option>
              <option>Data Analytics Intern</option>
              <option>Frontend Developer</option>
              <option>Cloud Engineering Intern</option>
            </select>

            <select defaultValue="All Status">
              <option>All Status</option>
              <option>Under Review</option>
              <option>Shortlisted</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
          </div>

          {/* Application List */}
          <div className="industry-application-list">
            {applications.map((application, index) => (
              <div
                className="industry-application-row"
                key={index}
              >
                <div className="industry-candidate-avatar">
                  {application.avatar}
                </div>

                <div className="industry-candidate-info">
                  <strong>{application.name}</strong>
                  <span>{application.role}</span>
                </div>

                <div className="industry-candidate-detail">
                  <span>Branch</span>
                  <strong>{application.branch}</strong>
                </div>

                <div className="industry-candidate-detail">
                  <span>CGPA</span>
                  <strong>{application.cgpa}</strong>
                </div>

                <div className="industry-candidate-detail industry-skills">
                  <span>Skills</span>
                  <strong>{application.skills}</strong>
                </div>

                <div className="industry-match-score">
                  <span>Match</span>
                  <strong>{application.match}</strong>
                </div>

                <span
                  className={`industry-status ${
                    application.status === "Shortlisted"
                      ? "active"
                      : application.status === "Rejected"
                      ? "rejected"
                      : "review"
                  }`}
                >
                  {application.status}
                </span>

                <button className="industry-candidate-button">
                  View
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Recruitment Pipeline */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">RECRUITMENT PIPELINE</p>
              <h2>Application Progress</h2>
            </div>
          </div>

          <div className="industry-pipeline">
            <div>
              <span className="pipeline-number">386</span>
              <span className="pipeline-label">
                Applications Received
              </span>
            </div>

            <div>
              <span className="pipeline-number">126</span>
              <span className="pipeline-label">
                Under Review
              </span>
            </div>

            <div>
              <span className="pipeline-number">84</span>
              <span className="pipeline-label">
                Shortlisted
              </span>
            </div>

            <div>
              <span className="pipeline-number">24</span>
              <span className="pipeline-label">
                Selected
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Applications;