import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";
import "./InstitutionDashboard.css";

function InstitutionDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [partners, setPartners] = useState([]);
  const [skillGaps, setSkillGaps] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          "http://localhost:5000/api/dashboard/institution",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch dashboard data."
          );
        }

        setDashboardData(data);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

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
        data.message || "Failed to fetch partners."
      );
    }

    setPartners(data.partners);

  } catch (err) {
    console.error("Partners error:", err);
  }
};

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

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to fetch skill gaps."
      );
    }

    setSkillGaps(data.skillGaps);

  } catch (err) {
    console.error("Skill gaps error:", err);
  }
};

const fetchActivities = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/dashboard/institution/activity",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to fetch activities."
      );
    }

    setActivities(data.activities);
  } catch (err) {
    console.error("Activity error:", err);
  }
};

    fetchDashboard();
    fetchPartners();
    fetchSkillGaps();
    fetchActivities();
  }, []);

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">

        {/* ERROR */}
        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {/* HEADER */}
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              INSTITUTION PORTAL
            </p>

            <h1>Institution Dashboard</h1>

            <p>
              Monitor student development, industry engagement,
              internships and placement progress.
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

        {/* OVERVIEW STATS */}
        <section className="institution-stats">

          {/* TOTAL STUDENTS */}
          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>

            <div>
              <p>Total Students</p>

              <h2>
                {loading
                  ? "..."
                  : dashboardData?.totalStudents ?? 0}
              </h2>

              <small>
                Students registered on SkillBridge
              </small>
            </div>
          </div>

          {/* PLACEMENT READINESS */}
          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>

            <div>
              <p>Placement Readiness</p>

              <h2>
                {loading
                  ? "..."
                  : `${dashboardData?.placementReadiness ?? 0}%`}
              </h2>

              <small>
                Based on current application outcomes
              </small>
            </div>
          </div>

          {/* INDUSTRY PARTNERS */}
          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>

            <div>
              <p>Industry Partners</p>

              <h2>
                {loading
                  ? "..."
                  : dashboardData?.totalIndustryPartners ?? 0}
              </h2>

              <small>
                Registered industry partners
              </small>
            </div>
          </div>

          {/* ACTIVE INTERNSHIPS */}
          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>

            <div>
              <p>Active Internships</p>

              <h2>
                {loading
                  ? "..."
                  : dashboardData?.activeInternships ?? 0}
              </h2>

              <small>
                Currently open opportunities
              </small>
            </div>
          </div>

        </section>

        {/* ANALYTICS OVERVIEW */}
        <section className="institution-grid">

          {/* SKILL DEVELOPMENT */}
          <div className="institution-card">

            <div className="institution-card-header">

              <div>
                <p className="card-label">
                  STUDENT DEVELOPMENT
                </p>

                <h2>Skill Development Overview</h2>
              </div>

              <button className="view-button">
                View Analytics →
              </button>

            </div>

            <div className="skill-progress-list">

              <div className="skill-progress-item">
                <div>
                  <span>Technical Skills</span>
                  <strong>82%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "82%" }}
                  ></div>
                </div>
              </div>

              <div className="skill-progress-item">
                <div>
                  <span>Communication</span>
                  <strong>74%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "74%" }}
                  ></div>
                </div>
              </div>

              <div className="skill-progress-item">
                <div>
                  <span>Problem Solving</span>
                  <strong>69%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "69%" }}
                  ></div>
                </div>
              </div>

              <div className="skill-progress-item">
                <div>
                  <span>Industry Readiness</span>
                  <strong>63%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: "63%" }}
                  ></div>
                </div>
              </div>

            </div>
          </div>

          {/* PLACEMENT OVERVIEW */}
          <div className="institution-card">

            <div className="institution-card-header">

              <div>
                <p className="card-label">
                  PLACEMENT
                </p>

                <h2>Placement Overview</h2>
              </div>

              <button className="view-button">
                Details →
              </button>

            </div>

            <div className="placement-overview">

              <div className="placement-circle">

                <div>
                  <strong>
                    {loading
                      ? "..."
                      : `${dashboardData?.placementReadiness ?? 0}%`}
                  </strong>

                  <span>Ready</span>
                </div>

              </div>

              <div className="placement-details">

                <div>
                  <span>Applications</span>

                  <strong>
                    {loading
                      ? "..."
                      : dashboardData?.totalApplications ?? 0}
                  </strong>
                </div>

                <div>
                  <span>Offers / Selected</span>

                  <strong>
                    {loading
                      ? "..."
                      : dashboardData?.selectedApplications ?? 0}
                  </strong>
                </div>

                <div>
                  <span>Active Internships</span>

                  <strong>
                    {loading
                      ? "..."
                      : dashboardData?.activeInternships ?? 0}
                  </strong>
                </div>

              </div>

            </div>
          </div>

        </section>

        {/* LOWER SECTION */}
        <section className="institution-grid">

          {/* INDUSTRY PARTNERS */}
          <div className="institution-card">

            <div className="institution-card-header">

              <div>
                <p className="card-label">
                  INDUSTRY ENGAGEMENT
                </p>

                <h2>Industry Partnerships</h2>
              </div>

              <button className="view-button">
                View Partners →
              </button>

            </div>

            <div className="partner-list">

  {partners.length === 0 ? (
    <p>No industry partners registered yet.</p>
  ) : (
    partners.map((partner) => (
      <div
        className="partner-row"
        key={partner._id}
      >
        <div className="partner-logo">
          {partner.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>{partner.name}</strong>

          <span>
            {partner.institution ||
              "Industry Partner"}
          </span>
        </div>

        <small>Active</small>
      </div>
    ))
  )}

</div>
          </div>

          {/* SKILL GAPS */}
          <div className="institution-card">

            <div className="institution-card-header">

              <div>
                <p className="card-label">
                  SKILL GAPS
                </p>

                <h2>Top Skill Gaps</h2>
              </div>

              <button className="view-button">
                Analyze →
              </button>

            </div>

            <div className="gap-list">

  {skillGaps.length === 0 ? (
    <p>No skill-gap data available yet.</p>
  ) : (
    skillGaps.slice(0, 5).map((gap) => {

      const percentage =
        dashboardData?.totalStudents > 0
          ? Math.round(
              (gap.count /
                dashboardData.totalStudents) *
                100
            )
          : 0;

      return (
        <div
          className="gap-row"
          key={gap.skill}
        >
          <span>{gap.skill}</span>

          <strong>{percentage}%</strong>
        </div>
      );
    })
  )}

</div>
          </div>

        </section>

        {/* RECENT ACTIVITY */}
        <section className="institution-card activity-card">

          <div className="institution-card-header">

            <div>
              <p className="card-label">
                RECENT ACTIVITY
              </p>

              <h2>Institution Updates</h2>
            </div>

            <button className="view-button">
              View Reports →
            </button>

          </div>

          <div className="activity-list">

  {activities.length === 0 ? (
    <p>No recent activity available.</p>
  ) : (
    activities.map((activity, index) => (
      <div
        className="activity-row"
        key={index}
      >
        <span className="activity-dot"></span>

        <div>
          <strong>
            {activity.title}
          </strong>

          <p>
            {activity.description}
            {" · "}
            {activity.status}
          </p>
        </div>

        <small>
          {new Date(
            activity.createdAt
          ).toLocaleDateString()}
        </small>
      </div>
    ))
  )}

</div>

        </section>

      </main>
    </div>
  );
}

export default InstitutionDashboard;