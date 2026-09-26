import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function ManageOpportunities() {
  const navigate = useNavigate();

  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      if (!token) {
        throw new Error("Please login again.");
      }

      const [opportunitiesResponse, applicationsResponse] =
        await Promise.all([
          fetch(
            "http://localhost:5000/api/opportunities",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),

          fetch(
            "http://localhost:5000/api/applications/received",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),
        ]);

      const opportunitiesData =
        await opportunitiesResponse.json();

      const applicationsData =
        await applicationsResponse.json();

      if (!opportunitiesResponse.ok) {
        throw new Error(
          opportunitiesData.message ||
            "Failed to fetch opportunities."
        );
      }

      if (!applicationsResponse.ok) {
        throw new Error(
          applicationsData.message ||
            "Failed to fetch applications."
        );
      }

      const allOpportunities =
        opportunitiesData.opportunities || [];

      const industryUserId =
        storedUser?._id || storedUser?.id;

      /*
        The API may return opportunities from multiple
        posters. Keep the opportunities created by the
        currently logged-in industry account.
      */
      const ownOpportunities =
        industryUserId
          ? allOpportunities.filter((opportunity) => {
              const postedBy =
                opportunity.postedBy;

              const postedById =
                typeof postedBy === "object"
                  ? postedBy?._id
                  : postedBy;

              return (
                !postedById ||
                postedById === industryUserId
              );
            })
          : allOpportunities;

      setOpportunities(ownOpportunities);
      setApplications(
        applicationsData.applications || []
      );
    } catch (err) {
      console.error(
        "Manage opportunities error:",
        err
      );

      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getApplicationCount = (opportunityId) => {
    return applications.filter((application) => {
      const opportunity =
        application.opportunity;

      const applicationOpportunityId =
        typeof opportunity === "object"
          ? opportunity?._id
          : opportunity;

      return (
        applicationOpportunityId ===
        opportunityId
      );
    }).length;
  };

  const activeOpportunities = useMemo(() => {
    return opportunities.filter(
      (opportunity) =>
        opportunity.status === "Open"
    ).length;
  }, [opportunities]);

  const totalApplications =
    applications.length;

  const closingSoon = useMemo(() => {
    const now = new Date();

    const sevenDaysFromNow =
      new Date(
        now.getTime() +
          7 * 24 * 60 * 60 * 1000
      );

    return opportunities.filter(
      (opportunity) => {
        if (
          opportunity.status !== "Open" ||
          !opportunity.deadline
        ) {
          return false;
        }

        const deadline = new Date(
          opportunity.deadline
        );

        return (
          deadline >= now &&
          deadline <= sevenDaysFromNow
        );
      }
    ).length;
  }, [opportunities]);

  const formatDate = (date) => {
    if (!date) {
      return "No deadline";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">
              OPPORTUNITIES
            </p>

            <h1>Manage Opportunities</h1>

            <p>
              Track your postings, applications,
              deadlines and recruitment activity
              from one place.
            </p>
          </div>

          <button
            className="industry-primary-button"
            onClick={() =>
              navigate("/industry/opportunities")
            }
          >
            + Post Opportunity
          </button>
        </header>

        {/* ================= ERROR ================= */}

        {error && (
          <section className="industry-card">
            <p>
              <strong>Error:</strong> {error}
            </p>

            <button
              className="industry-candidate-button"
              onClick={fetchData}
              style={{ marginTop: "12px" }}
            >
              Retry
            </button>
          </section>
        )}

        {/* ================= SUMMARY ================= */}

        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ▤
            </span>

            <div>
              <p>Active Postings</p>

              <h2>
                {loading
                  ? "..."
                  : activeOpportunities}
              </h2>

              <small>
                Currently accepting applications
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◯
            </span>

            <div>
              <p>Total Applications</p>

              <h2>
                {loading
                  ? "..."
                  : totalApplications}
              </h2>

              <small>
                Across your opportunities
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◇
            </span>

            <div>
              <p>Total Opportunities</p>

              <h2>
                {loading
                  ? "..."
                  : opportunities.length}
              </h2>

              <small>
                Published on SkillBridge
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◆
            </span>

            <div>
              <p>Closing Soon</p>

              <h2>
                {loading
                  ? "..."
                  : closingSoon}
              </h2>

              <small>
                Within the next 7 days
              </small>
            </div>
          </div>
        </section>

        {/* ================= OPPORTUNITY LIST ================= */}

        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                POSTINGS
              </p>

              <h2>Your Opportunities</h2>
            </div>

            <button
              className="industry-view-button"
              onClick={fetchData}
            >
              Refresh ↻
            </button>
          </div>

          <div className="industry-management-list">
            {loading ? (
              <div className="industry-management-row">
                <strong>
                  Loading opportunities...
                </strong>
              </div>
            ) : opportunities.length === 0 ? (
              <div className="industry-management-row">
                <div>
                  <strong>
                    No opportunities posted yet.
                  </strong>

                  <p style={{ marginTop: "8px" }}>
                    Create your first opportunity
                    for students.
                  </p>
                </div>

                <button
                  className="industry-candidate-button"
                  onClick={() =>
                    navigate(
                      "/industry/opportunities"
                    )
                  }
                >
                  Post Opportunity
                </button>
              </div>
            ) : (
              opportunities.map((opportunity) => {
                const applicationCount =
                  getApplicationCount(
                    opportunity._id
                  );

                const status =
                  opportunity.status === "Open"
                    ? "Active"
                    : "Closed";

                return (
                  <div
                    className="industry-management-row"
                    key={opportunity._id}
                  >
                    <div className="industry-management-icon">
                      {opportunity.title
                        ?.charAt(0)
                        ?.toUpperCase() || "O"}
                    </div>

                    <div className="industry-management-info">
                      <strong>
                        {opportunity.title}
                      </strong>

                      <div className="industry-management-meta">
                        <span>
                          {opportunity.type}
                        </span>

                        <span>
                          {opportunity.mode}
                        </span>

                        <span>
                          {opportunity.duration ||
                            "Duration not specified"}
                        </span>
                      </div>
                    </div>

                    <div className="industry-management-applications">
                      <strong>
                        {applicationCount}
                      </strong>

                      <span>
                        Applications
                      </span>
                    </div>

                    <div className="industry-management-deadline">
                      <span>
                        Deadline
                      </span>

                      <strong>
                        {formatDate(
                          opportunity.deadline
                        )}
                      </strong>
                    </div>

                    <span
                      className={`industry-status ${
                        status === "Active"
                          ? "active"
                          : "rejected"
                      }`}
                    >
                      {status}
                    </span>

                    <div className="industry-management-actions">
                      <button
                        onClick={() =>
                          navigate(
                            "/industry/applications"
                          )
                        }
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ================= RECRUITMENT PIPELINE ================= */}

        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                RECRUITMENT INSIGHTS
              </p>

              <h2>Application Pipeline</h2>
            </div>
          </div>

          <div className="industry-pipeline">
            <div>
              <span className="pipeline-number">
                {applications.length}
              </span>

              <span className="pipeline-label">
                Applications
              </span>
            </div>

            <div>
              <span className="pipeline-number">
                {
                  applications.filter(
                    (application) =>
                      application.status ===
                      "Applied"
                  ).length
                }
              </span>

              <span className="pipeline-label">
                Under Review
              </span>
            </div>

            <div>
              <span className="pipeline-number">
                {
                  applications.filter(
                    (application) =>
                      application.status ===
                      "Shortlisted"
                  ).length
                }
              </span>

              <span className="pipeline-label">
                Shortlisted
              </span>
            </div>

            <div>
              <span className="pipeline-number">
                {
                  applications.filter(
                    (application) =>
                      application.status ===
                      "Selected"
                  ).length
                }
              </span>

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

export default ManageOpportunities;