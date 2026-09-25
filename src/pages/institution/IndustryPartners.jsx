import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function IndustryPartners() {
  const [partners, setPartners] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [openOpportunities, setOpenOpportunities] = useState(0);

useEffect(() => {
  const fetchPartners = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/dashboard/institution/partners",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch industry partners."
        );
      }

      setPartners(data.partners);


    } catch (err) {
      console.error("Partners error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchPartners();
}, []);
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">INDUSTRY PARTNERS</p>
            <h1>Industry Partners</h1>
            <p>
              Manage and monitor industry relationships, collaborations,
              opportunities and institutional engagement.
            </p>
          </div>

          <div className="institution-profile">
            <div className="institution-avatar">I</div>
            <div>
              <strong>IIT (ISM) Dhanbad</strong>
              <span>Institution Admin</span>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="institution-stats">
          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Total Partners</p>
              <h2>
  {loading ? "..." : partners.length}
</h2>
<small>Registered industry partners</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Active Collaborations</p>
              <h2>
  {loading ? "..." : partners.length}
</h2>
<small>Currently active partners</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Open Opportunities</p>
              <h2>184</h2>
<small>Internships and jobs</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Industry Programs</p>
              <h2>42</h2>
              <small>Training and workshops</small>
            </div>
          </div>
        </section>

        {/* Active Partners */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">PARTNER NETWORK</p>
              <h2>Active Industry Partners</h2>
            </div>

            <button
  className="view-button"
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  View All Partners →
</button>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

<div className="partner-list">
  {loading ? (
    <p>Loading industry partners...</p>
  ) : partners.length === 0 ? (
    <p>No industry partners registered yet.</p>
  ) : (
    partners.map((partner) => (
      <div className="partner-row" key={partner._id}>
        <div className="partner-logo">
          {partner.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>{partner.name}</strong>

          <span>
            {partner.institution || "Industry Partner"}
          </span>
        </div>

        <small>Active</small>
      </div>
    ))
  )}
</div>
        </section>

        {/* Collaboration Overview */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">COLLABORATION TYPES</p>
                <h2>Industry Engagement</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Internships</span>
                <strong>72</strong>
              </div>

              <div className="gap-row">
                <span>Placement Drives</span>
                <strong>38</strong>
              </div>

              <div className="gap-row">
                <span>Live Projects</span>
                <strong>26</strong>
              </div>

              <div className="gap-row">
                <span>Training Programs</span>
                <strong>24</strong>
              </div>

              <div className="gap-row">
                <span>Research Projects</span>
                <strong>18</strong>
              </div>

              <div className="gap-row">
                <span>Mentorship Programs</span>
                <strong>12</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">OPPORTUNITY PIPELINE</p>
                <h2>Current Opportunities</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
  <span>Internships</span>
  <strong>{loading ? "..." : openOpportunities}</strong>
</div>

<div className="gap-row">
  <span>Full-time Jobs</span>
  <strong>—</strong>
</div>

<div className="gap-row">
  <span>Live Projects</span>
  <strong>—</strong>
</div>

<div className="gap-row">
  <span>Training Programs</span>
  <strong>—</strong>
</div>
            </div>
          </div>
        </section>

        {/* Partner Performance */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">PARTNER PERFORMANCE</p>
              <h2>Engagement by Partner</h2>
            </div>

            <button className="view-button">
              Detailed Analytics →
            </button>
          </div>

          <div className="skill-progress-list">
  {loading ? (
    <p>Loading partner performance...</p>
  ) : partners.length === 0 ? (
    <p>No partner data available.</p>
  ) : (
    partners.map((partner) => (
      <div className="skill-progress-item" key={partner._id}>
        <div>
          <span>{partner.name}</span>
          <strong>Active</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: "100%" }}
          ></div>
        </div>
      </div>
    ))
  )}
</div>
        </section>

        {/* Recent Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Partner Updates</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  TechNova Solutions posted 12 new opportunities
                </strong>
                <p>Internships and placements</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  InnovateX Labs started a new research collaboration
                </strong>
                <p>Research partnership</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  DataSphere Technologies launched a training program
                </strong>
                <p>Industry training</p>
              </div>

              <small>2 days ago</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  8 new companies registered on SkillBridge
                </strong>
                <p>Partner network</p>
              </div>

              <small>4 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default IndustryPartners;