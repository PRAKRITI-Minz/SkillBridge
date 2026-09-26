import { useEffect, useMemo, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function InternshipAnalytics() {
  const [data, setData] = useState(null);
  const [overviewData, setOverviewData] = useState(null);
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

    const fetchInternshipAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/internships",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch internship analytics.",
          );
        }

        setData(result);
      } catch (err) {
        console.error(
          "Internship analytics error:",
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
              "Failed to fetch institution overview.",
          );
        }

        setOverviewData(result.overview || null);
      } catch (err) {
        console.error(
          "Institution overview error:",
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
        fetchInternshipAnalytics(),
        fetchOverviewAnalytics(),
        fetchInstitutionUser(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const summary = data?.summary || {};

  const status = data?.status || {
    "Not Started": 0,
    "In Progress": 0,
    Completed: 0,
  };

  const internships = data?.internships || [];

  const totalInternships =
    summary.totalInternships || 0;

  const notStarted =
    summary.notStarted || 0;

  const inProgress =
    summary.inProgress || 0;

  const completed =
    summary.completed || 0;

  const averageProgress =
    summary.averageProgress || 0;

  const completionRate =
    summary.completionRate || 0;

  const totalStudents =
    overviewData?.totalStudents || 0;

  /*
    This is the number of internship records currently
    returned by the analytics endpoint.

    We do not call this "participating students",
    because one student can have more than one record.
  */

  const recordsPerStudent =
    totalStudents > 0
      ? Number(
          (
            (totalInternships / totalStudents) *
            100
          ).toFixed(1),
        )
      : 0;

  /*
    Group the returned internship records by type.
  */

  const typeDistribution = useMemo(() => {
    const map = {};

    internships.forEach((internship) => {
      const type =
        internship.type || "Unknown";

      if (!map[type]) {
        map[type] = 0;
      }

      map[type] += 1;
    });

    return Object.entries(map)
      .map(([type, count]) => ({
        type,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [internships]);

  /*
    Group the returned internship records by organization.
  */

  const partnerDistribution = useMemo(() => {
    const map = {};

    internships.forEach((internship) => {
      const organization =
        internship.organization ||
        "Unknown Organization";

      if (!map[organization]) {
        map[organization] = 0;
      }

      map[organization] += 1;
    });

    return Object.entries(map)
      .map(([organization, count]) => ({
        organization,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [internships]);

  /*
    Group the returned internship records by department.

    We show counts rather than percentages because the
    endpoint does not provide the total student population
    for each department.
  */

  const departmentDistribution = useMemo(() => {
    const map = {};

    internships.forEach((internship) => {
      const department =
        internship.department ||
        "Not Specified";

      if (!map[department]) {
        map[department] = 0;
      }

      map[department] += 1;
    });

    return Object.entries(map)
      .map(([department, count]) => ({
        department,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [internships]);

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionAdminName =
    institutionUser?.name ||
    "Institution Admin";

  const institutionInitial =
    institutionName.charAt(0).toUpperCase() || "I";

  const goToReports = () => {
    window.location.href =
      "/institution/reports";
  };

  const goToPartners = () => {
    window.location.href =
      "/institution/partners";
  };

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {/* ================= HEADER ================= */}

        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              INTERNSHIP ANALYTICS
            </p>

            <h1>Internship Analytics</h1>

            <p>
              Monitor internship participation,
              progress, completion and student
              industry exposure.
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
          {/* TOTAL INTERNSHIP RECORDS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ▤
            </span>

            <div>
              <p>Total Internships</p>

              <h2>
                {loading
                  ? "..."
                  : totalInternships}
              </h2>

              <small>
                Internship records in the institution
              </small>
            </div>
          </div>

          {/* IN PROGRESS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◇
            </span>

            <div>
              <p>In Progress</p>

              <h2>
                {loading
                  ? "..."
                  : inProgress}
              </h2>

              <small>
                Currently active internship records
              </small>
            </div>
          </div>

          {/* COMPLETED */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◯
            </span>

            <div>
              <p>Completed</p>

              <h2>
                {loading
                  ? "..."
                  : completed}
              </h2>

              <small>
                Successfully completed internships
              </small>
            </div>
          </div>

          {/* AVERAGE PROGRESS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◆
            </span>

            <div>
              <p>Average Progress</p>

              <h2>
                {loading
                  ? "..."
                  : `${averageProgress}%`}
              </h2>

              <small>
                Across current internship records
              </small>
            </div>
          </div>
        </section>

        {/* ================= OVERVIEW ================= */}

        <section className="institution-grid">
          {/* PARTICIPATION / STATUS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  INTERNSHIP STATUS
                </p>

                <h2>
                  Internship Progress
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
                      : `${completionRate}%`}
                  </strong>

                  <span>
                    Completed
                  </span>
                </div>
              </div>

              <div className="placement-details">
                <div>
                  <span>
                    Total Records
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : totalInternships}
                  </strong>
                </div>

                <div>
                  <span>
                    Not Started
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : notStarted}
                  </strong>
                </div>

                <div>
                  <span>
                    In Progress
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : inProgress}
                  </strong>
                </div>

                <div>
                  <span>
                    Completed
                  </span>

                  <strong>
                    {loading
                      ? "..."
                      : completed}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* STATUS BREAKDOWN */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  STATUS DISTRIBUTION
                </p>

                <h2>
                  Internship Lifecycle
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Not Started
                </span>

                <strong>
                  {loading
                    ? "..."
                    : status["Not Started"] ||
                      0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  In Progress
                </span>

                <strong>
                  {loading
                    ? "..."
                    : status["In Progress"] ||
                      0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Completed
                </span>

                <strong>
                  {loading
                    ? "..."
                    : status.Completed || 0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Average Progress
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${averageProgress}%`}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Completion Rate
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${completionRate}%`}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INTERNSHIP TYPES ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                INTERNSHIP DISTRIBUTION
              </p>

              <h2>
                Internships by Type
              </h2>
            </div>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading internship types...
              </p>
            ) : typeDistribution.length ===
              0 ? (
              <p>
                No internship records available
                yet.
              </p>
            ) : (
              typeDistribution
                .map((item) => {
                  const percentage =
                    totalInternships > 0
                      ? Math.round(
                          (item.count /
                            totalInternships) *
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
                          {item.count} record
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

        {/* ================= DEPARTMENT + PARTNERS ================= */}

        <section className="institution-grid">
          {/* DEPARTMENTS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  DEPARTMENT DISTRIBUTION
                </p>

                <h2>
                  Internship Records by Department
                </h2>
              </div>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading department data...
                </p>
              ) : departmentDistribution.length ===
                0 ? (
                <p>
                  No department data available
                  yet.
                </p>
              ) : (
                departmentDistribution
                  .slice(0, 8)
                  .map((department) => (
                    <div
                      className="gap-row"
                      key={department.department}
                    >
                      <span>
                        {department.department}
                      </span>

                      <strong>
                        {department.count} record
                        {department.count ===
                        1
                          ? ""
                          : "s"}
                      </strong>
                    </div>
                  ))
              )}
            </div>
          </div>

          {/* PARTNERS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  INDUSTRY ENGAGEMENT
                </p>

                <h2>
                  Internship Partners
                </h2>
              </div>

              <button
                className="view-button"
                onClick={goToPartners}
              >
                View All →
              </button>
            </div>

            <div className="partner-list">
              {loading ? (
                <p>
                  Loading partner data...
                </p>
              ) : partnerDistribution.length ===
                0 ? (
                <p>
                  No internship partner records
                  available yet.
                </p>
              ) : (
                partnerDistribution
                  .slice(0, 5)
                  .map((partner) => (
                    <div
                      className="partner-row"
                      key={partner.organization}
                    >
                      <div className="partner-logo">
                        {partner.organization
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <strong>
                          {partner.organization}
                        </strong>

                        <span>
                          {partner.count} internship
                          {partner.count ===
                          1
                            ? ""
                            : "s"}
                        </span>
                      </div>

                      <small>
                        Active Record
                      </small>
                    </div>
                  ))
              )}
            </div>
          </div>
        </section>

        {/* ================= RECENT INTERNSHIP RECORDS ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                LIVE INTERNSHIP DATA
              </p>

              <h2>
                Recent Internship Records
              </h2>
            </div>
          </div>

          <div className="activity-list">
            {loading ? (
              <p>
                Loading internship records...
              </p>
            ) : internships.length === 0 ? (
              <p>
                No internship records available
                yet.
              </p>
            ) : (
              internships
                .slice(0, 10)
                .map((internship) => (
                  <div
                    className="activity-row"
                    key={internship.id}
                  >
                    <span className="activity-dot"></span>

                    <div>
                      <strong>
                        {internship.student}
                        {" — "}
                        {internship.opportunity}
                      </strong>

                      <p>
                        {internship.organization}
                        {" · "}
                        {internship.status}
                        {" · "}
                        {internship.progress}%
                      </p>
                    </div>

                    <small>
                      {internship.startDate
                        ? new Date(
                            internship.startDate,
                          ).toLocaleDateString()
                        : internship.status}
                    </small>
                  </div>
                ))
            )}
          </div>
        </section>

        {/* ================= DATA NOTE ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                ANALYTICS NOTE
              </p>

              <h2>
                Current Data Coverage
              </h2>
            </div>
          </div>

          <div className="gap-list">
            <div className="gap-row">
              <span>
                Total institution students
              </span>

              <strong>
                {loading
                  ? "..."
                  : totalStudents}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Internship records
              </span>

              <strong>
                {loading
                  ? "..."
                  : totalInternships}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Records per student
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${recordsPerStudent}%`}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Average internship progress
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${averageProgress}%`}
              </strong>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InternshipAnalytics;