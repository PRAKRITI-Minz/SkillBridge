import { useEffect, useMemo, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";

function Reports() {
  const [overview, setOverview] = useState(null);
  const [skills, setSkills] = useState(null);
  const [assessments, setAssessments] = useState(null);
  const [internships, setInternships] = useState(null);
  const [placements, setPlacements] = useState(null);
  const [partners, setPartners] = useState(null);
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

    const fetchJson = async (url) => {
      const response = await fetch(url, {
        method: "GET",
        headers,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to fetch report data.",
        );
      }

      return result;
    };

    const loadReports = async () => {
      setLoading(true);

      try {
        const [
          overviewResult,
          skillsResult,
          assessmentsResult,
          internshipsResult,
          placementsResult,
          partnersResult,
          userResult,
        ] = await Promise.all([
          fetchJson(
            "http://localhost:5000/api/analytics/institution/overview",
          ),
          fetchJson(
            "http://localhost:5000/api/analytics/institution/skills",
          ),
          fetchJson(
            "http://localhost:5000/api/analytics/institution/assessments",
          ),
          fetchJson(
            "http://localhost:5000/api/analytics/institution/internships",
          ),
          fetchJson(
            "http://localhost:5000/api/analytics/institution/placements",
          ),
          fetchJson(
            "http://localhost:5000/api/analytics/institution/partners",
          ),
          fetchJson(
            "http://localhost:5000/api/users/me",
          ),
        ]);

        setOverview(
          overviewResult.overview || null,
        );

        setSkills(skillsResult || null);

        setAssessments(
          assessmentsResult || null,
        );

        setInternships(
          internshipsResult || null,
        );

        setPlacements(
          placementsResult || null,
        );

        setPartners(
          partnersResult || null,
        );

        setInstitutionUser(
          userResult.user || null,
        );
      } catch (err) {
        console.error(
          "Reports error:",
          err,
        );

        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  /* =========================================================
     SAFE DATA
  ========================================================= */

  const skillSummary =
    skills?.summary || {};

  const assessmentSummary =
    assessments?.summary || {};

  const internshipSummary =
    internships?.summary || {};

  const placementSummary =
    placements?.summary || {};

  const partnerSummary =
    partners?.summary || {};

  /* =========================================================
     OVERVIEW VALUES
  ========================================================= */

  const totalStudents =
    overview?.totalStudents || 0;

  const profileCompletionRate =
    overview?.profileCompletionRate || 0;

  const averageAssessmentScore =
    overview?.averageAssessmentScore || 0;

  const placementReadiness =
    overview?.placementReadiness || 0;

  const totalApplications =
    placementSummary.totalApplications || 0;

  const selectedApplications =
    placementSummary.selected || 0;

  const activeInternships =
    overview?.activeInternships || 0;

  const completedInternships =
    overview?.completedInternships || 0;

  const totalInternships =
    internshipSummary.totalInternships || 0;

  const activePartners =
    partnerSummary.totalPartners || 0;

  const openOpportunities =
    partnerSummary.openOpportunities || 0;

  const totalOpportunities =
    partnerSummary.totalOpportunities || 0;

  /* =========================================================
     INTERNSHIP PARTICIPATION

     This represents internship records relative to students.
     It is not presented as a unique-student participation
     rate because one student may have multiple records.
  ========================================================= */

  const internshipRecordCoverage =
    totalStudents > 0
      ? Math.min(
          100,
          Math.round(
            (totalInternships /
              totalStudents) *
              100,
          ),
        )
      : 0;

  /* =========================================================
     INDUSTRY PROGRAM TYPES
  ========================================================= */

  const programTypes = [
    "Faculty Internship",
    "Industrial Training",
    "FDP",
    "Research",
    "Consultancy",
    "Live Project",
  ];

  const industryPrograms =
    useMemo(() => {
      const typeMap = {};

      (partners?.partners || []).forEach(
        (partner) => {
          (partner.types || []).forEach(
            (item) => {
              const type =
                item.type || "Unknown";

              typeMap[type] =
                (typeMap[type] || 0) +
                (item.count || 0);
            },
          );
        },
      );

      return Object.entries(typeMap)
        .filter(([type]) =>
          programTypes.includes(type),
        )
        .reduce(
          (total, [, count]) =>
            total + count,
          0,
        );
    }, [partners]);

  /* =========================================================
     TOP SKILLS
  ========================================================= */

  const topSkills =
    skills?.topSkills || [];

  const topSkillGaps =
    skills?.skillGaps || [];

  /* =========================================================
     STUDENT OUTCOME DISTRIBUTION
  ========================================================= */

  const scoreDistribution =
    assessments?.scoreDistribution || {
      "0-39": 0,
      "40-59": 0,
      "60-74": 0,
      "75-89": 0,
      "90-100": 0,
    };

  /* =========================================================
     OPPORTUNITY DISTRIBUTION
  ========================================================= */

  const opportunityTypes =
    placements?.byOpportunityType || [];

  /* =========================================================
     RECENT DATA
  ========================================================= */

  const recentApplications =
    placements?.recentApplications || [];

  const recentInternships =
    internships?.internships || [];

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionAdminName =
    institutionUser?.name ||
    "Institution Admin";

  const institutionInitial =
    institutionName.charAt(0).toUpperCase() ||
    "I";

  /* =========================================================
     NAVIGATION
  ========================================================= */

  const goToStudents = () => {
    window.location.href =
      "/institution/students";
  };

  const goToSkills = () => {
    window.location.href =
      "/institution/skills";
  };

  const goToPlacements = () => {
    window.location.href =
      "/institution/placements";
  };

  const goToInternships = () => {
    window.location.href =
      "/institution/internships";
  };

  const goToPartners = () => {
    window.location.href =
      "/institution/partners";
  };

  /* =========================================================
     PRINT / SAVE REPORT
  ========================================================= */

  const generateReport = () => {
    window.print();
  };

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {/* ================= HEADER ================= */}

        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              INSTITUTION REPORTS
            </p>

            <h1>
              Reports & Insights
            </h1>

            <p>
              Access institution-wide reports
              covering students, skills,
              assessments, internships,
              placements and industry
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

        {/* ================= REPORT CONTROLS ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                REPORT CENTER
              </p>

              <h2>
                Institution Analytics Report
              </h2>
            </div>

            <button
              className="view-button"
              onClick={generateReport}
            >
              Print / Save PDF →
            </button>
          </div>

          <div className="gap-list">
            <div className="gap-row">
              <span>
                Report status
              </span>

              <strong>
                {loading
                  ? "Loading"
                  : "Live Data"}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Institution
              </span>

              <strong>
                {institutionName}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Report scope
              </span>

              <strong>
                Current platform data
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Generated
              </span>

              <strong>
                {new Date().toLocaleDateString()}
              </strong>
            </div>
          </div>
        </section>

        {/* ================= OVERVIEW STATS ================= */}

        <section className="institution-stats">
          <div className="institution-stat-card">
            <span className="stat-icon">
              ◯
            </span>

            <div>
              <p>
                Students
              </p>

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

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◇
            </span>

            <div>
              <p>
                Skills Tracked
              </p>

              <h2>
                {loading
                  ? "..."
                  : skills?.topSkills
                      ? new Set(
                          [
                            ...(skills.technicalSkills ||
                              []),
                            ...(skills.professionalSkills ||
                              []),
                          ].map((skill) =>
                            skill.name?.toLowerCase(),
                          ),
                        ).size
                      : 0}
              </h2>

              <small>
                Unique recorded competencies
              </small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◆
            </span>

            <div>
              <p>
                Applications
              </p>

              <h2>
                {loading
                  ? "..."
                  : totalApplications}
              </h2>

              <small>
                Student opportunity applications
              </small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">
              ▤
            </span>

            <div>
              <p>
                Industry Partners
              </p>

              <h2>
                {loading
                  ? "..."
                  : activePartners}
              </h2>

              <small>
                Organizations in the opportunity network
              </small>
            </div>
          </div>
        </section>

        {/* ================= AVAILABLE REPORTS ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                AVAILABLE REPORTS
              </p>

              <h2>
                Institution Reports
              </h2>
            </div>

            <button
              className="view-button"
              onClick={generateReport}
            >
              Generate Report →
            </button>
          </div>

          <div className="partner-list">
            {/* STUDENT DEVELOPMENT */}

            <div className="partner-row">
              <div className="partner-logo">
                S
              </div>

              <div>
                <strong>
                  Student Development Report
                </strong>

                <span>
                  {totalStudents} students ·{" "}
                  {profileCompletionRate}%
                  profile completion
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToStudents}
              >
                View
              </button>
            </div>

            {/* SKILL REPORT */}

            <div className="partner-row">
              <div className="partner-logo">
                K
              </div>

              <div>
                <strong>
                  Skill & Gap Report
                </strong>

                <span>
                  {skillSummary.totalSkillRecords ||
                    0}{" "}
                  skill records ·{" "}
                  {skillSummary.totalSkillGaps ||
                    0}{" "}
                  gap records
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToSkills}
              >
                View
              </button>
            </div>

            {/* ASSESSMENT REPORT */}

            <div className="partner-row">
              <div className="partner-logo">
                A
              </div>

              <div>
                <strong>
                  Assessment Performance Report
                </strong>

                <span>
                  {assessmentSummary.totalAssessments ||
                    0}{" "}
                  assessments · average{" "}
                  {assessmentSummary.averageOverall ||
                    0}
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToSkills}
              >
                View
              </button>
            </div>

            {/* PLACEMENT REPORT */}

            <div className="partner-row">
              <div className="partner-logo">
                P
              </div>

              <div>
                <strong>
                  Placement Performance Report
                </strong>

                <span>
                  {totalApplications} applications ·{" "}
                  {selectedApplications} selected
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToPlacements}
              >
                View
              </button>
            </div>

            {/* INTERNSHIP REPORT */}

            <div className="partner-row">
              <div className="partner-logo">
                I
              </div>

              <div>
                <strong>
                  Internship Participation Report
                </strong>

                <span>
                  {totalInternships} records ·{" "}
                  {completedInternships} completed
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToInternships}
              >
                View
              </button>
            </div>

            {/* INDUSTRY REPORT */}

            <div className="partner-row">
              <div className="partner-logo">
                N
              </div>

              <div>
                <strong>
                  Industry Engagement Report
                </strong>

                <span>
                  {activePartners} partners ·{" "}
                  {openOpportunities} open opportunities
                </span>
              </div>

              <button
                className="view-button"
                onClick={goToPartners}
              >
                View
              </button>
            </div>
          </div>
        </section>

        {/* ================= INSTITUTION SNAPSHOT ================= */}

        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  KEY INSIGHTS
                </p>

                <h2>
                  Institution Snapshot
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Student Profile Completion
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${profileCompletionRate}%`}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Average Assessment Score
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${averageAssessmentScore}%`}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Placement Readiness
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${placementReadiness}%`}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Average Internship Progress
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${internshipSummary.averageProgress || 0}%`}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Placement Selection Rate
                </span>

                <strong>
                  {loading
                    ? "..."
                    : `${placementSummary.selectedRate || 0}%`}
                </strong>
              </div>
            </div>
          </div>

          {/* INDUSTRY ALIGNMENT */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  INDUSTRY ALIGNMENT
                </p>

                <h2>
                  Collaboration Snapshot
                </h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Industry Partners
                </span>

                <strong>
                  {activePartners}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Total Opportunities
                </span>

                <strong>
                  {totalOpportunities}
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
                  {selectedApplications}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SKILL SNAPSHOT ================= */}

        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  TOP SKILLS
                </p>

                <h2>
                  Institution Skill Snapshot
                </h2>
              </div>

              <button
                className="view-button"
                onClick={goToSkills}
              >
                View Skills →
              </button>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading skill data...
                </p>
              ) : topSkills.length === 0 ? (
                <p>
                  No skill data available.
                </p>
              ) : (
                topSkills
                  .slice(0, 6)
                  .map((skill) => (
                    <div
                      className="gap-row"
                      key={skill.name}
                    >
                      <span>
                        {skill.name}
                      </span>

                      <strong>
                        {skill.count} student
                        {skill.count === 1
                          ? ""
                          : "s"}
                      </strong>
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
                  PRIORITY GAPS
                </p>

                <h2>
                  Skill Gap Snapshot
                </h2>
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
              {loading ? (
                <p>
                  Loading skill gaps...
                </p>
              ) : topSkillGaps.length === 0 ? (
                <p>
                  No skill-gap data available.
                </p>
              ) : (
                topSkillGaps
                  .slice(0, 6)
                  .map((gap) => (
                    <div
                      className="gap-row"
                      key={gap.skill}
                    >
                      <span>
                        {gap.skill}
                      </span>

                      <strong>
                        {gap.count} student
                        {gap.count === 1
                          ? ""
                          : "s"}
                      </strong>
                    </div>
                  ))
              )}
            </div>
          </div>
        </section>

        {/* ================= ASSESSMENT SNAPSHOT ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                ASSESSMENT ANALYTICS
              </p>

              <h2>
                Assessment Performance
              </h2>
            </div>
          </div>

          <div className="gap-list">
            <div className="gap-row">
              <span>
                Total Assessments
              </span>

              <strong>
                {loading
                  ? "..."
                  : assessmentSummary.totalAssessments ||
                    0}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Overall Average
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${assessmentSummary.averageOverall || 0}%`}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Technical Average
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${assessmentSummary.averageTechnical || 0}%`}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Professional Average
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${assessmentSummary.averageProfessional || 0}%`}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Aptitude Average
              </span>

              <strong>
                {loading
                  ? "..."
                  : `${assessmentSummary.averageAptitude || 0}%`}
              </strong>
            </div>
          </div>

          <div
            className="skill-progress-list"
            style={{ marginTop: "20px" }}
          >
            <p className="card-label">
              SCORE DISTRIBUTION
            </p>

            {Object.entries(
              scoreDistribution,
            ).map(([range, count]) => (
              <div
                className="skill-progress-item"
                key={range}
              >
                <div>
                  <span>
                    {range}
                  </span>

                  <strong>
                    {count} assessment
                    {count === 1
                      ? ""
                      : "s"}
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width:
                        assessmentSummary.totalAssessments >
                        0
                          ? `${Math.round(
                              (count /
                                assessmentSummary.totalAssessments) *
                                100,
                            )}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PLACEMENT + INTERNSHIP ================= */}

        <section className="institution-grid">
          {/* PLACEMENT */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  PLACEMENT
                </p>

                <h2>
                  Placement Funnel
                </h2>
              </div>

              <button
                className="view-button"
                onClick={goToPlacements}
              >
                Details →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Applications
                </span>

                <strong>
                  {placementSummary.applied ||
                    0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Shortlisted
                </span>

                <strong>
                  {placementSummary.shortlisted ||
                    0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Interview
                </span>

                <strong>
                  {placementSummary.interview ||
                    0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Selected
                </span>

                <strong>
                  {selectedApplications}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Rejected
                </span>

                <strong>
                  {placementSummary.rejected ||
                    0}
                </strong>
              </div>
            </div>

            <div
              className="skill-progress-list"
              style={{ marginTop: "20px" }}
            >
              <div className="skill-progress-item">
                <div>
                  <span>
                    Selection Rate
                  </span>

                  <strong>
                    {placementSummary.selectedRate ||
                      0}
                    %
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        placementSummary.selectedRate ||
                          0,
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* INTERNSHIPS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  INTERNSHIPS
                </p>

                <h2>
                  Internship Lifecycle
                </h2>
              </div>

              <button
                className="view-button"
                onClick={goToInternships}
              >
                Details →
              </button>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>
                  Total Records
                </span>

                <strong>
                  {totalInternships}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Not Started
                </span>

                <strong>
                  {internshipSummary.notStarted ||
                    0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  In Progress
                </span>

                <strong>
                  {internshipSummary.inProgress ||
                    0}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Completed
                </span>

                <strong>
                  {completedInternships}
                </strong>
              </div>

              <div className="gap-row">
                <span>
                  Completion Rate
                </span>

                <strong>
                  {internshipSummary.completionRate ||
                    0}
                  %
                </strong>
              </div>
            </div>

            <div
              className="skill-progress-list"
              style={{ marginTop: "20px" }}
            >
              <div className="skill-progress-item">
                <div>
                  <span>
                    Average Progress
                  </span>

                  <strong>
                    {internshipSummary.averageProgress ||
                      0}
                    %
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        internshipSummary.averageProgress ||
                          0,
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OPPORTUNITY DISTRIBUTION ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                OPPORTUNITY DISTRIBUTION
              </p>

              <h2>
                Applications by Opportunity Type
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToPlacements}
            >
              View Placement Analytics →
            </button>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading opportunity data...
              </p>
            ) : opportunityTypes.length ===
              0 ? (
              <p>
                No application distribution data available.
              </p>
            ) : (
              opportunityTypes
                .slice(0, 8)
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

        {/* ================= RECENT DATA ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                RECENT DATA
              </p>

              <h2>
                Recent Institution Activity
              </h2>
            </div>
          </div>

          <div className="activity-list">
            {recentApplications.length === 0 &&
            recentInternships.length === 0 ? (
              <p>
                No recent institution activity
                available yet.
              </p>
            ) : (
              <>
                {recentApplications
                  .slice(0, 4)
                  .map((application) => (
                    <div
                      className="activity-row"
                      key={`application-${application.id}`}
                    >
                      <span className="activity-dot"></span>

                      <div>
                        <strong>
                          {application.student}
                          {" — "}
                          {application.opportunity}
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
                  ))}

                {recentInternships
                  .slice(0, 3)
                  .map((internship) => (
                    <div
                      className="activity-row"
                      key={`internship-${internship.id}`}
                    >
                      <span className="activity-dot"></span>

                      <div>
                        <strong>
                          {internship.student}
                          {" — "}
                          {internship.opportunity}
                        </strong>

                        <p>
                          Internship{" "}
                          {internship.status}
                          {" · "}
                          {internship.progress}%
                          progress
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
                  ))}
              </>
            )}
          </div>
        </section>

        {/* ================= REPORT FOOTER ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                REPORT SUMMARY
              </p>

              <h2>
                Current Platform Coverage
              </h2>
            </div>
          </div>

          <div className="gap-list">
            <div className="gap-row">
              <span>
                Students
              </span>

              <strong>
                {totalStudents}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Skill Records
              </span>

              <strong>
                {skillSummary.totalSkillRecords ||
                  0}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Assessments
              </span>

              <strong>
                {assessmentSummary.totalAssessments ||
                  0}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Applications
              </span>

              <strong>
                {totalApplications}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Internship Records
              </span>

              <strong>
                {totalInternships}
              </strong>
            </div>

            <div className="gap-row">
              <span>
                Industry Partners
              </span>

              <strong>
                {activePartners}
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
          </div>

          <div
            style={{
              marginTop: "22px",
            }}
          >
            <small>
              This report reflects the current
              SkillBridge database state at the time
              it is viewed or printed.
            </small>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Reports;