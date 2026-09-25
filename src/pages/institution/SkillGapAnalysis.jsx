import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function SkillGapAnalysis() {
  const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchSkillGaps = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/dashboard/institution/skill-gaps",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to fetch skill gaps."
        );
      }

      setData(result);
    } catch (err) {
      console.error("Skill gap error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchSkillGaps();
}, []);
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">SKILL GAP ANALYSIS</p>
            <h1>Skill Gap Analysis</h1>
            <p>
              Identify competency gaps between current student skills
              and industry requirements.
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
            <span className="stat-icon">◇</span>
            <div>
              <p>Skills Analyzed</p>
              <h2>
  {loading ? "..." : data?.skillGaps?.length || 0}
</h2>
<small>Identified skill gaps</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Critical Gaps</p>
              <h2>
  {loading
    ? "..."
    : data?.skillGaps?.filter((item) => item.count >= 3).length || 0}
</h2>
<small>Require immediate attention</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Moderate Gaps</p>
              <h2>
  {loading
    ? "..."
    : data?.skillGaps?.filter((item) => item.count >= 2 && item.count < 3).length || 0}
</h2>
<small>Development recommended</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Skills on Track</p>
              <h2>—</h2>
<small>No data available yet</small>
            </div>
          </div>
        </section>

        {/* Critical Gaps */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">INDUSTRY ALIGNMENT</p>
              <h2>Critical Skill Gaps</h2>
            </div>

            <button className="view-button">
              Full Gap Report →
            </button>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

<div className="skill-progress-list">
  {loading ? (
    <p>Loading skill gaps...</p>
  ) : data?.skillGaps?.length === 0 ? (
    <p>No skill gaps identified yet.</p>
  ) : (
    data?.skillGaps?.map((item) => (
      <div className="skill-progress-item" key={item.skill}>
        <div>
          <span>{item.skill}</span>
          <strong>{item.count} students</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(item.count * 20, 100)}%`
            }}
          ></div>
        </div>
      </div>
    ))
  )}
</div>
        </section>

        {/* Gap Details */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">TECHNICAL SKILLS</p>
                <h2>Technical Skill Gaps</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>System Design</span>
                <strong>42%</strong>
              </div>

              <div className="gap-row">
                <span>Cloud Computing</span>
                <strong>38%</strong>
              </div>

              <div className="gap-row">
                <span>DevOps</span>
                <strong>36%</strong>
              </div>

              <div className="gap-row">
                <span>Machine Learning</span>
                <strong>29%</strong>
              </div>

              <div className="gap-row">
                <span>Cybersecurity</span>
                <strong>24%</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PROFESSIONAL SKILLS</p>
                <h2>Soft Skill Gaps</h2>
              </div>
            </div>

            <div className="gap-list">
  {loading ? (
    <p>Loading...</p>
  ) : data?.skillGaps?.length === 0 ? (
    <p>No soft skill gaps found.</p>
  ) : (
    data?.skillGaps?.slice(0, 5).map((item) => (
      <div className="gap-row" key={item.skill}>
        <span>{item.skill}</span>
        <strong>{item.count} students</strong>
      </div>
    ))
  )}
</div>
          </div>
        </section>

        {/* Department Gap Analysis */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT ANALYSIS</p>
              <h2>Skill Gap by Department</h2>
            </div>

            <button className="view-button">
              Compare Departments →
            </button>
          </div>

          <div className="skill-progress-list">
  <div className="skill-progress-item">
    <div>
      <span>Department-wise analysis</span>
      <strong>Coming soon</strong>
    </div>

    <div className="progress-track">
      <div
        className="progress-fill"
        style={{ width: "0%" }}
      ></div>
    </div>
  </div>
</div>
        </section>

        {/* Recommended Actions */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">ACTION PLAN</p>
              <h2>Recommended Development Areas</h2>
            </div>

            <button className="view-button">
              Create Program →
            </button>
          </div>

          <div className="partner-list">
  {loading ? (
    <p>Loading recommendations...</p>
  ) : data?.skillGaps?.length === 0 ? (
    <p>No development areas identified yet.</p>
  ) : (
    data?.skillGaps?.slice(0, 4).map((item, index) => (
      <div className="partner-row" key={item.skill}>
        <div className="partner-logo">
          {index + 1}
        </div>

        <div>
          <strong>{item.skill} Development</strong>
          <span>
            Recommended based on identified student skill gaps
          </span>
        </div>

        <small>
          {item.count >= 3 ? "High" : "Medium"}
        </small>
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
              <h2>Skill Gap Updates</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
  {loading ? (
    <p>Loading recent activity...</p>
  ) : data?.skillGaps?.length === 0 ? (
    <p>No recent skill gap activity.</p>
  ) : (
    data.skillGaps.slice(0, 3).map((item) => (
      <div className="activity-row" key={item.skill}>
        <span className="activity-dot"></span>

        <div>
          <strong>
            {item.skill} identified as a skill gap
          </strong>

          <p>
            {item.count} student{item.count !== 1 ? "s" : ""} affected
          </p>
        </div>

        <small>Current</small>
      </div>
    ))
  )}
</div>
        </section>
      </main>
    </div>
  );
}

export default SkillGapAnalysis;