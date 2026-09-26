import { useEffect, useMemo, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function IndustryPartners() {
  const [data, setData] = useState(null);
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
              "Failed to fetch industry partner analytics.",
          );
        }

        setData(result);
      } catch (err) {
        console.error(
          "Partner analytics error:",
          err,
        );
        setError(err.message);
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
        fetchPartnerAnalytics(),
        fetchInstitutionUser(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const summary = data?.summary || {};

  const partners = data?.partners || [];

  const totalPartners =
    summary.totalPartners || 0;

  const totalOpportunities =
    summary.totalOpportunities || 0;

  const openOpportunities =
    summary.openOpportunities || 0;

  const totalApplications =
    summary.totalApplications || 0;

  const totalSelected =
    summary.totalSelected || 0;

  /*
    "Active collaborations" is not directly available
    in the current backend model.

    We therefore use partners that currently have at least
    one open opportunity and label the metric as Active Partners.
  */

  const activePartners = partners.filter(
    (partner) =>
      (partner.openOpportunities || 0) > 0,
  );

  /*
    Aggregate all opportunity types across all partners.
  */

  const opportunityTypes = useMemo(() => {
    const typeMap = {};

    partners.forEach((partner) => {
      if (!Array.isArray(partner.types)) {
        return;
      }

      partner.types.forEach((item) => {
        const type =
          item.type || "Unknown";

        if (!typeMap[type]) {
          typeMap[type] = 0;
        }

        typeMap[type] += item.count || 0;
      });
    });

    return Object.entries(typeMap)
      .map(([type, count]) => ({
        type,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [partners]);

  /*
    Program-style opportunity types.
  */

  const programTypes = [
    "Faculty Internship",
    "Industrial Training",
    "FDP",
    "Research",
    "Consultancy",
    "Live Project",
  ];

  const industryPrograms =
    opportunityTypes
      .filter((item) =>
        programTypes.includes(item.type),
      )
      .reduce(
        (total, item) => total + item.count,
        0,
      );

  /*
    Maximum opportunity count is used only to scale the
    visual bars. It is NOT treated as a percentage.
  */

  const maxPartnerOpportunities =
    partners.reduce(
      (maximum, partner) =>
        Math.max(
          maximum,
          partner.opportunities || 0,
        ),
      0,
    );

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionAdminName =
    institutionUser?.name ||
    "Institution Admin";

  const institutionInitial =
    institutionName.charAt(0).toUpperCase() ||
    "I";

  const goToDashboard = () => {
    window.location.href =
      "/institution";
  };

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
              INDUSTRY PARTNERS
            </p>

            <h1>Industry Partners</h1>

            <p>
              Monitor industry relationships,
              opportunities and institutional
              engagement.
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
          {/* TOTAL PARTNERS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◆
            </span>

            <div>
              <p>Total Partners</p>

              <h2>
                {loading
                  ? "..."
                  : totalPartners}
              </h2>

              <small>
                Organizations represented in opportunities
              </small>
            </div>
          </div>

          {/* ACTIVE PARTNERS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◇
            </span>

            <div>
              <p>Active Partners</p>

              <h2>
                {loading
                  ? "..."
                  : activePartners.length}
              </h2>

              <small>
                Partners with open opportunities
              </small>
            </div>
          </div>

          {/* OPEN OPPORTUNITIES */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ▤
            </span>

            <div>
              <p>Open Opportunities</p>

              <h2>
                {loading
                  ? "..."
                  : openOpportunities}
              </h2>

              <small>
                Currently open across the network
              </small>
            </div>
          </div>

          {/* INDUSTRY PROGRAMS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◯
            </span>

            <div>
              <p>Industry Programs</p>

              <h2>
                {loading
                  ? "..."
                  : industryPrograms}
              </h2>

              <small>
                Training, research and collaboration opportunities
              </small>
            </div>
          </div>
        </section>

        {/* ================= PARTNER NETWORK ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                PARTNER NETWORK
              </p>

              <h2>
                Active Industry Partners
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToDashboard}
            >
              Dashboard →
            </button>
          </div>

          <div className="partner-list">
            {loading ? (
              <p>
                Loading industry partners...
              </p>
            ) : partners.length === 0 ? (
              <p>
                No industry partners registered yet.
              </p>
            ) : (
              partners
                .slice(0, 10)
                .map((partner) => {
                  const name =
                    partner.organization ||
                    "Unknown Organization";

                  const openCount =
                    partner.openOpportunities ||
                    0;

                  const totalPartnerOpportunities =
                    partner.opportunities || 0;

                  const applications =
                    partner.applications || 0;

                  const selected =
                    partner.selected || 0;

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
                            totalPartnerOpportunities
                          }{" "}
                          opportunit
                          {totalPartnerOpportunities ===
                          1
                            ? "y"
                            : "ies"}
                          {" · "}
                          {applications} application
                          {applications === 1
                            ? ""
                            : "s"}
                        </span>
                      </div>

                      <small>
                        {openCount > 0
                          ? `${openCount} Open`
                          : "Connected"}
                      </small>
                    </div>
                  );
                })
            )}
          </div>
        </section>

        {/* ================= COLLABORATION / OPPORTUNITY OVERVIEW ================= */}

        <section className="institution-grid">
          {/* OPPORTUNITY TYPES */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  OPPORTUNITY TYPES
                </p>

                <h2>
                  Industry Engagement
                </h2>
              </div>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading engagement data...
                </p>
              ) : opportunityTypes.length ===
                0 ? (
                <p>
                  No industry opportunities available yet.
                </p>
              ) : (
                opportunityTypes
                  .slice(0, 8)
                  .map((item) => (
                    <div
                      className="gap-row"
                      key={item.type}
                    >
                      <span>
                        {item.type}
                      </span>

                      <strong>
                        {item.count}
                      </strong>
                    </div>
                  ))
              )}
            </div>
          </div>

          {/* PIPELINE */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  OPPORTUNITY PIPELINE
                </p>

                <h2>
                  Current Pipeline
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Total Opportunities
                </span>

                <strong>
                  {loading
                    ? "..."
                    : totalOpportunities}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Open Opportunities
                </span>

                <strong>
                  {loading
                    ? "..."
                    : openOpportunities}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Total Applications
                </span>

                <strong>
                  {loading
                    ? "..."
                    : totalApplications}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Selected Candidates
                </span>

                <strong>
                  {loading
                    ? "..."
                    : totalSelected}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Overall Selection Rate
                </span>

                <strong>
                  {loading
                    ? "..."
                    : totalApplications > 0
                      ? `${Math.round(
                          (totalSelected /
                            totalApplications) *
                            100,
                        )}%`
                      : "0%"}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROGRAM DISTRIBUTION ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                PROGRAM DISTRIBUTION
              </p>

              <h2>
                Industry Programs
              </h2>
            </div>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading program distribution...
              </p>
            ) : opportunityTypes.filter(
                (item) =>
                  programTypes.includes(
                    item.type,
                  ),
              ).length === 0 ? (
              <p>
                No industry program opportunities
                available yet.
              </p>
            ) : (
              opportunityTypes
                .filter((item) =>
                  programTypes.includes(
                    item.type,
                  ),
                )
                .map((item) => {
                  const percentage =
                    industryPrograms > 0
                      ? Math.round(
                          (item.count /
                            industryPrograms) *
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
                          {item.count}{" "}
                          opportunit
                          {item.count === 1
                            ? "y"
                            : "ies"}{" "}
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

        {/* ================= PARTNER PERFORMANCE ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                PARTNER PERFORMANCE
              </p>

              <h2>
                Opportunity Volume by Partner
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToReports}
            >
              Reports →
            </button>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading partner performance...
              </p>
            ) : partners.length === 0 ? (
              <p>
                No partner data available.
              </p>
            ) : (
              partners
                .slice(0, 8)
                .map((partner) => {
                  const count =
                    partner.opportunities ||
                    0;

                  const percentage =
                    maxPartnerOpportunities >
                    0
                      ? Math.round(
                          (count /
                            maxPartnerOpportunities) *
                            100,
                        )
                      : 0;

                  return (
                    <div
                      className="skill-progress-item"
                      key={`performance-${partner.organization}`}
                    >
                      <div>
                        <span>
                          {partner.organization ||
                            "Unknown Organization"}
                        </span>

                        <strong>
                          {count} opportunit
                          {count === 1
                            ? "y"
                            : "ies"}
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

        {/* ================= PARTNER APPLICATION OUTCOMES ================= */}

        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  APPLICATION OUTCOMES
                </p>

                <h2>
                  Partner Selection Activity
                </h2>
              </div>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading selection activity...
                </p>
              ) : partners.length === 0 ? (
                <p>
                  No partner application data available.
                </p>
              ) : (
                partners
                  .slice(0, 6)
                  .map((partner) => (
                    <div
                      className="gap-row"
                      key={`selection-${partner.organization}`}
                    >
                      <span>
                        {partner.organization ||
                          "Unknown Organization"}
                      </span>

                      <strong>
                        {partner.selected || 0}/
                        {partner.applications || 0}
                      </strong>
                    </div>
                  ))
              )}
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  NETWORK SUMMARY
                </p>

                <h2>
                  Partner Network Snapshot
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Organizations
                </span>

                <strong>
                  {totalPartners}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Active Partners
                </span>

                <strong>
                  {activePartners.length}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Open Opportunities
                </span>

                <strong>
                  {openOpportunities}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Industry Programs
                </span>

                <strong>
                  {industryPrograms}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Selected Candidates
                </span>

                <strong>
                  {totalSelected}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RECENT ACTIVITY ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                LIVE PARTNER DATA
              </p>

              <h2>
                Partner Updates
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToDashboard}
            >
              Dashboard →
            </button>
          </div>

          <div className="activity-list">
            {loading ? (
              <p>
                Loading partner updates...
              </p>
            ) : partners.length === 0 ? (
              <p>
                No recent partner data available.
              </p>
            ) : (
              partners
                .slice(0, 6)
                .map((partner) => (
                  <div
                    className="activity-row"
                    key={`activity-${partner.organization}`}
                  >
                    <span className="activity-dot"></span>

                    <div>
                      <strong>
                        {partner.organization ||
                          "Unknown Organization"}
                      </strong>

                      <p>
                        {partner.opportunities || 0}{" "}
                        opportunit
                        {partner.opportunities ===
                        1
                          ? "y"
                          : "ies"}
                        {" · "}
                        {partner.applications || 0}{" "}
                        application
                        {partner.applications ===
                        1
                          ? ""
                          : "s"}
                        {" · "}
                        {partner.selected || 0}{" "}
                        selected
                      </p>
                    </div>

                    <small>
                      {partner.openOpportunities >
                      0
                        ? "Active"
                        : "Connected"}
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

export default IndustryPartners;