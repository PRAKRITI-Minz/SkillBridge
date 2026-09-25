import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function InternshipAnalytics() {
  const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchInternshipAnalytics = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        "http://localhost:5000/api/dashboard/institution/internships",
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
            "Failed to fetch internship analytics."
        );
      }

      setData(result);
    } catch (err) {
      console.error(
        "Internship analytics error:",
        err
      );

      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchInternshipAnalytics();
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
            <p className="institution-eyebrow">INTERNSHIP ANALYTICS</p>
            <h1>Internship Analytics</h1>
            <p>
              Monitor internship participation, opportunities, applications
              and student industry exposure.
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
            <span className="stat-icon">▤</span>
            <div>
              <p>Internship Participation</p>
              <h2>
  {loading
    ? "..."
    : data?.totalStudents > 0
    ? `${Math.round(
        ((data?.selectedInterns ?? 0) /
          data.totalStudents) *
          100
      )}%`
    : "0%"}
</h2>

<small>
  Students with selected internships
</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Active Opportunities</p>
              <h2>
  {loading
    ? "..."
    : data?.activeInternships ?? 0}
</h2>

<small>
  Currently available
</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Applications</p>
              <h2>
  {loading
    ? "..."
    : data?.internshipApplications ?? 0}
</h2>

<small>
  Internship applications
</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Completed Internships</p>
              <h2>
  {loading
    ? "..."
    : data?.selectedInterns ?? 0}
</h2>

<small>
  Selected internship applications
</small>
            </div>
          </div>
        </section>

        {/* Internship Overview */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">INTERNSHIP PARTICIPATION</p>
                <h2>Student Participation</h2>
              </div>

              <button className="view-button">
                Detailed Report →
              </button>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>68%</strong>
                  <span>Participating</span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>Total Students</span>
                  <strong>2,480</strong>
                </div>

                <div>
                  <span>Participating</span>
                  <strong>1,686</strong>
                </div>

                <div>
                  <span>Completed</span>
                  <strong>1,126</strong>
                </div>

                <div>
                  <span>Currently Active</span>
                  <strong>560</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">APPLICATION FUNNEL</p>
                <h2>Internship Applications</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Applications</span>
                <strong>2,840</strong>
              </div>

              <div className="gap-row">
                <span>Shortlisted</span>
                <strong>1,420</strong>
              </div>

              <div className="gap-row">
                <span>Selected</span>
                <strong>1,184</strong>
              </div>

              <div className="gap-row">
                <span>Started</span>
                <strong>1,160</strong>
              </div>

              <div className="gap-row">
                <span>Completed</span>
                <strong>1,126</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Internship Types */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">INTERNSHIP DISTRIBUTION</p>
              <h2>Internships by Type</h2>
            </div>

            <button className="view-button">
              View Opportunities →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Software Development</span>
                <strong>38%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "38%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Research & Development</span>
                <strong>24%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "24%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Data & Analytics</span>
                <strong>17%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "17%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Core Engineering</span>
                <strong>13%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "13%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Other Domains</span>
                <strong>8%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "8%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Department Participation + Industry Partners */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">DEPARTMENT PARTICIPATION</p>
                <h2>Internship Participation</h2>
              </div>

              <button className="view-button">
                Compare →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Computer Science & Engineering</span>
                <strong>82%</strong>
              </div>

              <div className="gap-row">
                <span>Electronics & Communication</span>
                <strong>74%</strong>
              </div>

              <div className="gap-row">
                <span>Electrical Engineering</span>
                <strong>69%</strong>
              </div>

              <div className="gap-row">
                <span>Mechanical Engineering</span>
                <strong>61%</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">INDUSTRY ENGAGEMENT</p>
                <h2>Top Internship Partners</h2>
              </div>

              <button className="view-button">
                View All →
              </button>
            </div>

            <div className="partner-list">
              <div className="partner-row">
                <div className="partner-logo">T</div>

                <div>
                  <strong>TechNova Solutions</strong>
                  <span>42 internship opportunities</span>
                </div>

                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">I</div>

                <div>
                  <strong>InnovateX Labs</strong>
                  <span>26 internship opportunities</span>
                </div>

                <small>Active</small>
              </div>

              <div className="partner-row">
                <div className="partner-logo">D</div>

                <div>
                  <strong>DataSphere Technologies</strong>
                  <span>31 internship opportunities</span>
                </div>

                <small>Active</small>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Internship Updates</h2>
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
                  86 students started new internships
                </strong>
                <p>Internship participation</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  42 new internship opportunities were posted
                </strong>
                <p>Industry opportunities</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  64 students completed their internship programs
                </strong>
                <p>Completion activity</p>
              </div>

              <small>2 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InternshipAnalytics;