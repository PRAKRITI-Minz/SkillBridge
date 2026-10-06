import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";
import "./InstitutionDashboard.css";

function InstitutionDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [skillAnalytics, setSkillAnalytics] = useState(null);
  const [partners, setPartners] = useState([]);
  const [skillGaps, setSkillGaps] = useState([]);
  const [activities, setActivities] = useState([]);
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

    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard/institution",
          {
            method: "GET",
            headers,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch dashboard data.",
          );
        }

        setDashboardData(data);
      } catch (err) {
        console.error("Dashboard error:", err);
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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch institution analytics.",
          );
        }

        setAnalyticsData(data.overview || null);
      } catch (err) {
        console.error("Overview analytics error:", err);
        setError(err.message);
      }
    };

    const fetchSkillAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/skills",
          {
            method: "GET",
            headers,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch skill analytics.",
          );
        }

        setSkillAnalytics(data || null);
        setSkillGaps(data.skillGaps || []);
      } catch (err) {
        console.error("Skill analytics error:", err);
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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch partner analytics.",
          );
        }

        setPartners(data.partners || []);
      } catch (err) {
        console.error("Partner analytics error:", err);
      }
    };

    const fetchActivities = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard/institution/activity",
          {
            method: "GET",
            headers,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch activities.",
          );
        }

        setActivities(data.activities || []);
      } catch (err) {
        console.error("Activity error:", err);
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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch institution profile.",
          );
        }

        setInstitutionUser(data.user || null);
      } catch (err) {
        console.error("Institution profile error:", err);
      }
    };

    const loadAllData = async () => {
      setLoading(true);

      await Promise.all([
        fetchDashboard(),
        fetchOverviewAnalytics(),
        fetchSkillAnalytics(),
        fetchPartnerAnalytics(),
        fetchActivities(),
        fetchInstitutionUser(),
      ]);

      setLoading(false);
    };

    loadAllData();
  }, []);

  /*
    Prefer the new analytics API for overview metrics.
    Fallback to the older dashboard API so the page remains
    usable even if one analytics request is temporarily unavailable.
  */

  const totalStudents =
    analyticsData?.totalStudents ??
    dashboardData?.totalStudents ??
    0;

  const placementReadiness =
    analyticsData?.placementReadiness ??
    dashboardData?.placementReadiness ??
    0;

  const totalIndustryPartners =
    analyticsData?.activePartners ??
    dashboardData?.totalIndustryPartners ??
    partners.length ??
    0;

  const activeInternships =
    analyticsData?.activeInternships ??
    dashboardData?.activeInternships ??
    0;

  const totalApplications =
    analyticsData?.totalApplications ??
    dashboardData?.totalApplications ??
    0;

  const selectedApplications =
    analyticsData?.selectedApplications ??
    dashboardData?.selectedApplications ??
    0;

  /*
    Skill coverage:
    percentage of students who have at least one
    technical or professional skill recorded.
  */

  const studentsWithSkills =
    skillAnalytics?.summary?.studentsWithSkills ?? 0;

  const skillCoveragePercentage =
    totalStudents > 0
      ? Math.round(
          (studentsWithSkills / totalStudents) * 100,
        )
      : 0;

  /*
    Internship participation:
    currently active + completed internships relative
    to the student population.
  */

  const completedInternships =
    analyticsData?.completedInternships ?? 0;

  const internshipParticipationPercentage =
    totalStudents > 0
      ? Math.min(
          100,
          Math.round(
            ((activeInternships + completedInternships) /
              totalStudents) *
              100,
          ),
        )
      : 0;

  /*
    We intentionally do not invent a technical-skill
    percentage from number of skill records because one
    student can have multiple skills.
  */

  const technicalSkillPercentage = undefined;

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionDisplayName =
    institutionName.trim() || "Institution";

  const institutionAdminName =
    institutionUser?.name || "Institution Admin";

  const institutionInitial =
    institutionDisplayName
      .charAt(0)
      .toUpperCase() || "I";

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {/* ================= ERROR ================= */}

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {/* ================= HEADER ================= */}

        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              INSTITUTION PORTAL
            </p>

            <h1>Institution Dashboard</h1>

            <p>
              Monitor student development, industry
              engagement, internships and placement
              progress.
            </p>
          </div>

          <div className="institution-profile">
            <div className="institution-avatar">
              {institutionInitial}
            </div>

            <div>
              <strong>{institutionDisplayName}</strong>

              <span>{institutionAdminName}</span>
            </div>
          </div>
        </header>

        {/* ================= OVERVIEW STATS ================= */}

        <section className="institution-stats">
          {/* TOTAL STUDENTS */}

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>

            <div>
              <p>Total Students</p>

              <h2>
                {loading ? "..." : totalStudents}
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
                  : `${placementReadiness}%`}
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
                  : totalIndustryPartners}
              </h2>

              <small>
                Organizations connected through opportunities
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
                  : activeInternships}
              </h2>

              <small>
                Internships currently in progress or not started
              </small>
            </div>
          </div>
        </section>

        {/* ================= ANALYTICS OVERVIEW ================= */}

        <section className="institution-grid">
          {/* ================= SKILL DEVELOPMENT ================= */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  STUDENT DEVELOPMENT
                </p>

                <h2>Skill Development Overview</h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/skills")
                }
              >
                View Analytics →
              </button>
            </div>

            <div className="skill-progress-list">
              {/* TECHNICAL SKILLS */}

              <div className="skill-progress-item">
                <div>
                  <span>Technical Skills</span>

                  <strong>
                    {technicalSkillPercentage !==
                    undefined
                      ? `${technicalSkillPercentage}%`
                      : "—"}
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width:
                        technicalSkillPercentage !==
                        undefined
                          ? `${technicalSkillPercentage}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              {/* SKILL COVERAGE */}

              <div className="skill-progress-item">
                <div>
                  <span>Skill Coverage</span>

                  <strong>
                    {skillCoveragePercentage}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${skillCoveragePercentage}%`,
                    }}
                  />
                </div>
              </div>

              {/* PLACEMENT READINESS */}

              <div className="skill-progress-item">
                <div>
                  <span>Placement Readiness</span>

                  <strong>
                    {placementReadiness}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Number(placementReadiness) || 0,
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* INTERNSHIP PARTICIPATION */}

              <div className="skill-progress-item">
                <div>
                  <span>Internship Participation</span>

                  <strong>
                    {internshipParticipationPercentage}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${internshipParticipationPercentage}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ================= PLACEMENT OVERVIEW ================= */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PLACEMENT</p>

                <h2>Placement Overview</h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/placements")
                }
              >
                Details →
              </button>
            </div>

            <div className="placement-overview">
              <div className="placement-circle">
                <div>
                  <strong>
                    {loading
                      ? "..."
                      : `${placementReadiness}%`}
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
                      : totalApplications}
                  </strong>
                </div>

                <div>
                  <span>Offers / Selected</span>

                  <strong>
                    {loading
                      ? "..."
                      : selectedApplications}
                  </strong>
                </div>

                <div>
                  <span>Active Internships</span>

                  <strong>
                    {loading
                      ? "..."
                      : activeInternships}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= LOWER SECTION ================= */}

        <section className="institution-grid">
          {/* ================= INDUSTRY PARTNERS ================= */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  INDUSTRY ENGAGEMENT
                </p>

                <h2>Industry Partnerships</h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/partners")
                }
              >
                View Partners →
              </button>
            </div>

            <div className="partner-list">
              {partners.length === 0 ? (
                <p>
                  No industry partners registered yet.
                </p>
              ) : (
                partners.slice(0, 5).map((partner) => {
                  const partnerName =
                    partner.organization ||
                    partner.name ||
                    "Unknown Organization";

                  const partnerSubtitle =
                     partner.institution ||
                       `${partner.opportunities || 0} ${
                           partner.opportunities === 1
                             ? "opportunity"
                             : "opportunities"
                  }`;
   
  

                  const partnerInitial =
                    partnerName
                      .charAt(0)
                      .toUpperCase();

                  return (
                    <div
                      className="partner-row"
                      key={partnerName}
                    >
                      <div className="partner-logo">
                        {partnerInitial}
                      </div>

                      <div>
                        <strong>
                          {partnerName}
                        </strong>

                        <span>
                          {partnerSubtitle}
                        </span>
                      </div>

                      <small>
                        {partner.openOpportunities >
                        0
                          ? "Active"
                          : "Connected"}
                      </small>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ================= SKILL GAPS ================= */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  SKILL GAPS
                </p>

                <h2>Top Skill Gaps</h2>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  (window.location.href =
                    "/institution/skill-gaps")
                }
              >
                Analyze →
              </button>
            </div>

            <div className="gap-list">
              {skillGaps.length === 0 ? (
                <p>
                  No skill-gap data available yet.
                </p>
              ) : (
                skillGaps
                  .slice(0, 5)
                  .map((gap) => {
                    const percentage =
                      totalStudents > 0
                        ? Math.round(
                            (gap.count /
                              totalStudents) *
                              100,
                          )
                        : 0;

                    return (
                      <div
                        className="gap-row"
                        key={gap.skill}
                      >
                        <span>{gap.skill}</span>

                        <strong>
                          {percentage}%
                        </strong>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </section>

        {/* ================= RECENT ACTIVITY ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                RECENT ACTIVITY
              </p>

              <h2>Institution Updates</h2>
            </div>

            <button
              className="view-button"
              onClick={() =>
                (window.location.href =
                  "/institution/reports")
              }
            >
              View Reports →
            </button>
          </div>

          <div className="activity-list">
            {activities.length === 0 ? (
              <p>
                No recent activity available.
              </p>
            ) : (
              activities.map(
                (activity, index) => (
                  <div
                    className="activity-row"
                    key={
                      activity._id ||
                      activity.id ||
                      index
                    }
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
                      {activity.createdAt
                        ? new Date(
                            activity.createdAt,
                          ).toLocaleDateString()
                        : "Recently"}
                    </small>
                  </div>
                ),
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default InstitutionDashboard;
