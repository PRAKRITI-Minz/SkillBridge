import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function PlacementAnalytics() {
    const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlacementAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          "http://localhost:5000/api/dashboard/institution/placement",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch placement analytics."
          );
        }

        setData(result);
      } catch (err) {
        console.error("Placement analytics error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlacementAnalytics();
  }, []);
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {error && (
  <div className="dashboard-error">
    {error}
  </div>
)}
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">PLACEMENT ANALYTICS</p>
            <h1>Placement Analytics</h1>
            <p>
              Monitor placement performance, applications, offers and
              recruitment activity across the institution.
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
            <span className="stat-icon">◯</span>
            <div>
              <p>Placement Rate</p>
              <h2>
  {loading ? "..." : `${data?.placementRate ?? 0}%`}
</h2>
<small>Based on current applications</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Eligible Students</p>
              <h2>
  {loading ? "..." : data?.totalStudents ?? 0}
</h2>
<small>Registered students</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Offers Received</p>
              <h2>
  {loading ? "..." : data?.selected ?? 0}
</h2>
<small>Selected applications</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Companies Hiring</p>
              <h2>—</h2>
<small>Recruiter analytics coming next</small>
            </div>
          </div>
        </section>

        {/* Placement Performance */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PLACEMENT PERFORMANCE</p>
                <h2>Overall Placement Status</h2>
              </div>

              <button className="view-button">
                Detailed Report →
              </button>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>
  {loading ? "..." : `${data?.placementRate ?? 0}%`}
</strong>

<span>Selected</span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>Total Students</span>
<strong>
  {loading ? "..." : data?.totalStudents ?? 0}
</strong>
                </div>

                <div>
                  <span>Selected</span>
<strong>
  {loading ? "..." : data?.selected ?? 0}
</strong>
                </div>

                <div>
                  <span>Applications</span>
<strong>
  {loading ? "..." : data?.totalApplications ?? 0}
</strong>
                </div>

                <div>
                  <span>Shortlisted</span>
<strong>
  {loading ? "..." : data?.shortlisted ?? 0}
</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">APPLICATION FUNNEL</p>
                <h2>Recruitment Funnel</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Applications</span>
                <strong>
  {loading ? "..." : data?.totalApplications ?? 0}
</strong>
              </div>

              <div className="gap-row">
                <span>Shortlisted</span>
                <strong>
  {loading ? "..." : data?.shortlisted ?? 0}
</strong>
              </div>

              <div className="gap-row">
                <span>Interviewed</span>
                <strong>
  {loading ? "..." : data?.interviews ?? 0}
</strong>
              </div>

              <div className="gap-row">
                <span>Offers</span>
                <strong>
  {loading ? "..." : data?.selected ?? 0}
</strong>
              </div>

              <div className="gap-row">
                <span>Accepted</span>
                <strong>—</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Department Placement */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT PERFORMANCE</p>
              <h2>Placement Rate by Department</h2>
            </div>

            <button className="view-button">
              Compare Departments →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Computer Science & Engineering</span>
                <strong>91%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "91%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electronics & Communication</span>
                <strong>84%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "84%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electrical Engineering</span>
                <strong>79%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "79%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Mechanical Engineering</span>
                <strong>72%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "72%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Recruiter Activity */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">RECRUITER ACTIVITY</p>
                <h2>Active Recruiters</h2>
              </div>

              <button className="view-button">
                View Recruiters →
              </button>
            </div>

            <div className="partner-list">
              <div className="partner-row">
                <div className="partner-logo">T</div>

                <div>
                  <strong>TechNova Solutions</strong>
                  <span>Technology · 42 openings</span>
                </div>

                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">I</div>

                <div>
                  <strong>InnovateX Labs</strong>
                  <span>Research · 18 openings</span>
                </div>

                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">D</div>

                <div>
                  <strong>DataSphere Technologies</strong>
                  <span>Data & Cloud · 26 openings</span>
                </div>

                <small>Active</small>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PLACEMENT READINESS</p>
                <h2>Student Readiness</h2>
              </div>

              <button className="view-button">
                Analyze →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Highly Ready</span>
                <strong>42%</strong>
              </div>

              <div className="gap-row">
                <span>Placement Ready</span>
                <strong>34%</strong>
              </div>

              <div className="gap-row">
                <span>Developing</span>
                <strong>17%</strong>
              </div>

              <div className="gap-row">
                <span>Needs Support</span>
                <strong>7%</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Placement Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Placement Updates</h2>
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
                  86 students received placement offers
                </strong>
                <p>Recruitment activity</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  TechNova Solutions completed campus interviews
                </strong>
                <p>Recruitment drive</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  120 students were shortlisted for technical rounds
                </strong>
                <p>Placement process</p>
              </div>

              <small>2 days ago</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  15 new companies registered as recruiters
                </strong>
                <p>Industry engagement</p>
              </div>

              <small>4 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PlacementAnalytics;