import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function PlacementAnalytics() {
  const [placementData, setPlacementData] = useState(null);
  const [overviewData, setOverviewData] = useState(null);
  const [partnerData, setPartnerData] = useState(null);
  const [institutionUser, setInstitutionUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again.");
      setLoading(false);
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const fetchPlacementAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/placements",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch placement analytics.",
          );
        }

        setPlacementData(result);
      } catch (err) {
        console.error(
          "Placement analytics error:",
          err,
        );
        setError(err.message);
      }
    };

    const fetchOverviewAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/overview",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch overview analytics.",
          );
        }

        setOverviewData(result.overview || null);
      } catch (err) {
        console.error(
          "Overview analytics error:",
          err,
        );
      }
    };

    const fetchPartnerAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/partners",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch partner analytics.",
          );
        }

        setPartnerData(result);
      } catch (err) {
        console.error(
          "Partner analytics error:",
          err,
        );
      }
    };

    const fetchInstitutionUser = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/users/me",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch institution profile.",
          );
        }

        setInstitutionUser(result.user || null);
      } catch (err) {
        console.error(
          "Institution profile error:",
          err,
        );
      }
    };

    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        fetchPlacementAnalytics(),
        fetchOverviewAnalytics(),
        fetchPartnerAnalytics(),
        fetchInstitutionUser(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const summary = placementData?.summary || {};

  const status = placementData?.status || {
    Applied: 0,
    Shortlisted: 0,
    Interview: 0,
    Selected: 0,
    Rejected: 0,
  };

  const byOpportunityType =
    placementData?.byOpportunityType || [];

  const recentApplications =
    placementData?.recentApplications || [];

  const partners = partnerData?.partners || [];

  const totalStudents =
    overviewData?.totalStudents || 0;

  const totalApplications =
    summary.totalApplications || 0;

  const selected =
    summary.selected || 0;

  const shortlisted =
    summary.shortlisted || 0;

  const interviews =
    summary.interview || 0;

  const rejected =
    summary.rejected || 0;

  const applied =
    summary.applied || 0;

  const selectedRate =
    summary.selectedRate || 0;

  /*
    This metric means:
    selected applications as a percentage of the
    registered student population.

    It is NOT presented as an independent prediction
    of student readiness.
  */
  const selectionCoverage =
    totalStudents > 0
      ? Number(
          ((selected / totalStudents) * 100).toFixed(1),
        )
      : 0;

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionAdminName =
    institutionUser?.name ||
    "Institution Admin";

  const institutionInitial =
    institutionName.charAt(0).toUpperCase() || "I";

  const activeRecruiters = partners
    .filter(
      (partner) =>
        partner.openOpportunities > 0,
    )
    .slice(0, 5);

  const goToReports = () => {
    window.location.href =
      "/institution/reports";
  };

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {/* ================= HEADER ================= */}

        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              PLACEMENT ANALYTICS
            </p>

            <h1>Placement Analytics</h1>

            <p>
              Monitor placement performance,
              applications, offers and recruitment
              activity across the institution.
            </p>
          </div>

          <div className="institution-profile">
            <div className="institution-avatar">
              {institutionInitial}
            </div>

            <div>
              <strong>
                {institutionName}
              </strong>

              <span>
                {institutionAdminName}
              </span>
            </div>
          </div>
        </header>

        {/* ================= ERROR ================= */}

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {/* ================= OVERVIEW STATS ================= */}

        <section className="institution-stats">
          {/* SELECTION RATE */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◯
            </span>

            <div>
              <p>Selection Rate</p>

              <h2>
                {loading
                  ? "..."
                  : `${selectedRate}%`}
              </h2>

              <small>
                Selected applications out of all applications
              </small>
            </div>
          </div>

          {/* STUDENTS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◇
            </span>

            <div>
              <p>Students</p>

              <h2>
                {loading
                  ? "..."
                  : totalStudents}
              </h2>

              <small>
                Registered student population
              </small>
            </div>
          </div>

          {/* OFFERS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◆
            </span>

            <div>
              <p>Offers Received</p>

              <h2>
                {loading
                  ? "..."
                  : selected}
              </h2>

              <small>
                Selected applications
              </small>
            </div>
          </div>

          {/* COMPANIES */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ▤
            </span>

            <div>
              <p>Companies Hiring</p>

              <h2>
                {loading
                  ? "..."
                  : activeRecruiters.length}
              </h2>

              <small>
                Partners with active opportunities
              </small>
            </div>
          </div>
        </section>

        {/* ================= PLACEMENT PERFORMANCE ================= */}

        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  PLACEMENT PERFORMANCE
                </p>

                <h2>
                  Overall Placement Status
                </h2>
              </div>

              <button
                className="view-button"
                onClick={goToReports}
              >
                Detailed Report →
              </button>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>
                    {loading
                      ? "..."
                      : `${selectedRate}%`}
                  </strong>

                  <span>
                    Selected
                  </span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>
                    Total Students
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : totalStudents}
                  </strong>
                </div>

                <div>
                  <span>
                    Selected
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : selected}
                  </strong>
                </div>

                <div>
                  <span>
                    Applications
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : totalApplications}
                  </strong>
                </div>

                <div>
                  <span>
                    Shortlisted
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : shortlisted}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* APPLICATION FUNNEL */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  APPLICATION FUNNEL
                </p>

                <h2>
                  Recruitment Funnel
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Applications
                </span>

                <strong>
                  {loading
                    ? "..."
                    : applied}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Shortlisted
                </span>

                <strong>
                  {loading
                    ? "..."
                    : shortlisted}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Interview
                </span>

                <strong>
                  {loading
                    ? "..."
                    : interviews}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Offers / Selected
                </span>

                <strong>
                  {loading
                    ? "..."
                    : selected}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Rejected
                </span>

                <strong>
                  {loading
                    ? "..."
                    : rejected}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OPPORTUNITY DISTRIBUTION ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                APPLICATION DISTRIBUTION
              </p>

              <h2>
                Applications by Opportunity Type
              </h2>
            </div>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading opportunity analytics...
              </p>
            ) : byOpportunityType.length === 0 ? (
              <p>
                No opportunity application data
                available yet.
              </p>
            ) : (
              byOpportunityType
                .slice(0, 7)
                .map((item) => {
                  const percentage =
                    totalApplications > 0
                      ? Math.round(
                          (item.count /
                            totalApplications) *
                            100,
                        )
                      : 0;

                  return (
                    <div
                      className="skill-progress-item"
                      key={item.type}
                    >
                      <div>
                        <span>
                          {item.type}
                        </span>

                        <strong>
                          {item.count} application
                          {item.count === 1
                            ? ""
                            : "s"}{" "}
                          · {percentage}%
                        </strong>
                      </div>

                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </section>

        {/* ================= RECRUITER ACTIVITY ================= */}

        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  RECRUITER ACTIVITY
                </p>

                <h2>
                  Active Recruiters
                </h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/partners")
                }
              >
                View Recruiters →
              </button>
            </div>

            <div className="partner-list">
              {loading ? (
                <p>
                  Loading recruiters...
                </p>
              ) : activeRecruiters.length ===
                0 ? (
                <p>
                  No active recruiters found.
                </p>
              ) : (
                activeRecruiters.map(
                  (partner) => {
                    const name =
                      partner.organization ||
                      "Unknown Organization";

                    return (
                      <div
                        className="partner-row"
                        key={name}
                      >
                        <div className="partner-logo">
                          {name
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>
                            {name}
                          </strong>

                          <span>
                            {
                              partner.openOpportunities
                            }{" "}
                            open opportunit
                            {partner.openOpportunities ===
                            1
                              ? "y"
                              : "ies"}
                          </span>
                        </div>

                        <small>
                          Active
                        </small>
                      </div>
                    );
                  },
                )
              )}
            </div>
          </div>

          {/* SELECTION COVERAGE */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  STUDENT OUTCOMES
                </p>

                <h2>
                  Student Selection Coverage
                </h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/readiness")
                }
              >
                Analyze →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Registered Students
                </span>

                <strong>
                  {totalStudents}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Students Selected
                </span>

                <strong>
                  {selected}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Selection Coverage
                </span>

                <strong>
                  {selectionCoverage}%
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Students With Applications
                </span>

                <strong>
                  {new Set(
                    recentApplications.map(
                      (application) =>
                        application.student,
                    ),
                  ).size}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RECENT APPLICATIONS ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                RECENT APPLICATIONS
              </p>

              <h2>
                Placement Updates
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToReports}
            >
              View Reports →
            </button>
          </div>

          <div className="activity-list">
            {loading ? (
              <p>
                Loading recent applications...
              </p>
            ) : recentApplications.length ===
              0 ? (
              <p>
                No recent placement activity
                available.
              </p>
            ) : (
              recentApplications
                .slice(0, 6)
                .map((application) => (
                  <div
                    className="activity-row"
                    key={application.id}
                  >
                    <span className="activity-dot"></span>

                    <div>
                      <strong>
                        {application.student}
                        {" — "}
                        {
                          application.opportunity
                        }
                      </strong>

                      <p>
                        {application.organization}
                        {" · "}
                        {application.status}
                      </p>
                    </div>

                    <small>
                      {application.createdAt
                        ? new Date(
                            application.createdAt,
                          ).toLocaleDateString()
                        : "Recently"}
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

export default PlacementAnalytics;