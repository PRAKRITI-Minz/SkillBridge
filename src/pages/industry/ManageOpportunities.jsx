import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function ManageOpportunities() {
  const opportunities = [
    {
      title: "Software Development Intern",
      type: "Internship",
      mode: "Hybrid",
      applications: 126,
      positions: 12,
      deadline: "30 Oct 2026",
      status: "Active",
    },
    {
      title: "Data Analytics Intern",
      type: "Internship",
      mode: "Remote",
      applications: 84,
      positions: 8,
      deadline: "05 Nov 2026",
      status: "Active",
    },
    {
      title: "Frontend Developer",
      type: "Full-time",
      mode: "On-site",
      applications: 72,
      positions: 5,
      deadline: "12 Nov 2026",
      status: "Active",
    },
    {
      title: "Cloud Engineering Intern",
      type: "Internship",
      mode: "Hybrid",
      applications: 56,
      positions: 6,
      deadline: "18 Nov 2026",
      status: "Active",
    },
    {
      title: "Product Research Project",
      type: "Live Project",
      mode: "Remote",
      applications: 31,
      positions: 4,
      deadline: "25 Nov 2026",
      status: "Draft",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">OPPORTUNITIES</p>
            <h1>Manage Opportunities</h1>
            <p>
              Track your postings, applications, deadlines and recruitment
              activity from one place.
            </p>
          </div>

          <button className="industry-primary-button">
            + Post Opportunity
          </button>
        </header>

        {/* Summary */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">▤</span>
            <div>
              <p>Active Postings</p>
              <h2>42</h2>
              <small>Currently accepting applications</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Total Applications</p>
              <h2>386</h2>
              <small>Across active postings</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Drafts</p>
              <h2>03</h2>
              <small>Not published yet</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Closing Soon</p>
              <h2>04</h2>
              <small>Within the next 7 days</small>
            </div>
          </div>
        </section>

        {/* Opportunity List */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">POSTINGS</p>
              <h2>Your Opportunities</h2>
            </div>

            <button className="industry-view-button">
              Filter & Sort ↓
            </button>
          </div>

          <div className="industry-management-list">
            {opportunities.map((opportunity, index) => (
              <div
                className="industry-management-row"
                key={index}
              >
                <div className="industry-management-icon">
                  {opportunity.title.charAt(0)}
                </div>

                <div className="industry-management-info">
                  <strong>{opportunity.title}</strong>

                  <div className="industry-management-meta">
                    <span>{opportunity.type}</span>
                    <span>{opportunity.mode}</span>
                    <span>{opportunity.positions} Positions</span>
                  </div>
                </div>

                <div className="industry-management-applications">
                  <strong>{opportunity.applications}</strong>
                  <span>Applications</span>
                </div>

                <div className="industry-management-deadline">
                  <span>Deadline</span>
                  <strong>{opportunity.deadline}</strong>
                </div>

                <span
                  className={`industry-status ${
                    opportunity.status === "Active"
                      ? "active"
                      : "draft"
                  }`}
                >
                  {opportunity.status}
                </span>

                <div className="industry-management-actions">
                  <button>Edit</button>
                  <button>Manage</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recruitment Tips */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">RECRUITMENT INSIGHTS</p>
              <h2>Posting Performance</h2>
            </div>
          </div>

          <div className="industry-pipeline">
            <div>
              <span className="pipeline-number">91%</span>
              <span className="pipeline-label">
                Applications meeting skill requirements
              </span>
            </div>

            <div>
              <span className="pipeline-number">68%</span>
              <span className="pipeline-label">
                Applications from eligible branches
              </span>
            </div>

            <div>
              <span className="pipeline-number">42%</span>
              <span className="pipeline-label">
                Candidates shortlisted
              </span>
            </div>

            <div>
              <span className="pipeline-number">18%</span>
              <span className="pipeline-label">
                Candidates selected
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ManageOpportunities;