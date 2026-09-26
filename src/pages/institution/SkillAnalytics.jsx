import { useEffect, useState } from "react";
import InstitutionSidebar from "./InstitutionSidebar";
import "./InstitutionDashboard.css";

function SkillAnalytics() {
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

    const fetchSkillAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/institution/skills",
          {
            method: "GET",
            headers,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "Failed to fetch skill analytics.",
          );
        }

        setData(result);
      } catch (err) {
        console.error("Skill analytics error:", err);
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
        fetchSkillAnalytics(),
        fetchInstitutionUser(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const summary = data?.summary || {};

  const technicalSkills = data?.technicalSkills || [];

  const professionalSkills =
    data?.professionalSkills || [];

  const topSkills = data?.topSkills || [];

  const skillGaps = data?.skillGaps || [];

  const departments = data?.departments || [];

  const institutionName =
    institutionUser?.institution ||
    "Institution";

  const institutionAdminName =
    institutionUser?.name ||
    "Institution Admin";

  const institutionInitial =
    institutionName.charAt(0).toUpperCase() || "I";

  /*
    Total unique skill names.

    The backend provides technicalSkills and
    professionalSkills separately, so we combine them
    and remove duplicate names.
  */

  const uniqueSkillNames = new Set(
    [
      ...technicalSkills,
      ...professionalSkills,
    ].map((skill) => skill.name?.toLowerCase()),
  );

  const skillsTracked = uniqueSkillNames.size;

  const studentsWithSkills =
    summary.studentsWithSkills || 0;

  const totalStudents =
    summary.totalStudents || 0;

  const totalSkillRecords =
    summary.totalSkillRecords || 0;

  const totalSkillGaps =
    summary.totalSkillGaps || 0;

  const skillCoveragePercentage =
    totalStudents > 0
      ? Math.round(
          (studentsWithSkills / totalStudents) * 100,
        )
      : 0;

  const goToSkillGapAnalysis = () => {
    window.location.href =
      "/institution/skill-gaps";
  };

  const goToStudentAnalytics = () => {
    window.location.href =
      "/institution/students";
  };

  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        {/* ================= HEADER ================= */}

        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">
              SKILL ANALYTICS
            </p>

            <h1>Skill Analytics</h1>

            <p>
              Track student skill development and
              understand the institution's current
              competency landscape.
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
          {/* SKILLS TRACKED */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◇
            </span>

            <div>
              <p>Skills Tracked</p>

              <h2>
                {loading
                  ? "..."
                  : skillsTracked}
              </h2>

              <small>
                Unique skills across student profiles
              </small>
            </div>
          </div>

          {/* STUDENTS WITH SKILLS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◆
            </span>

            <div>
              <p>Students With Skills</p>

              <h2>
                {loading
                  ? "..."
                  : studentsWithSkills}
              </h2>

              <small>
                Students with recorded competencies
              </small>
            </div>
          </div>

          {/* TOTAL SKILL RECORDS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ◯
            </span>

            <div>
              <p>Total Skill Records</p>

              <h2>
                {loading
                  ? "..."
                  : totalSkillRecords}
              </h2>

              <small>
                Technical + professional records
              </small>
            </div>
          </div>

          {/* SKILL GAP RECORDS */}

          <div className="institution-stat-card">
            <span className="stat-icon">
              ▤
            </span>

            <div>
              <p>Skill Gap Records</p>

              <h2>
                {loading
                  ? "..."
                  : totalSkillGaps}
              </h2>

              <small>
                Gaps identified across student profiles
              </small>
            </div>
          </div>
        </section>

        {/* ================= CORE SKILLS ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                CORE COMPETENCIES
              </p>

              <h2>
                Institution Skill Profile
              </h2>
            </div>

            <button
              className="view-button"
              onClick={goToStudentAnalytics}
            >
              Student Analytics →
            </button>
          </div>

          {/* SKILL COVERAGE */}

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>
                  Student Skill Coverage
                </span>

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
          </div>

          {/* TECHNICAL SKILLS */}

          <div
            className="skill-progress-list"
            style={{ marginTop: "22px" }}
          >
            <p className="card-label">
              TECHNICAL SKILLS
            </p>

            {loading ? (
              <p>Loading technical skills...</p>
            ) : technicalSkills.length === 0 ? (
              <p>
                No technical skill data available yet.
              </p>
            ) : (
              technicalSkills
                .slice(0, 7)
                .map((skill) => {
                  const percentage =
                    totalStudents > 0
                      ? Math.round(
                          (skill.count /
                            totalStudents) *
                            100,
                        )
                      : 0;

                  return (
                    <div
                      className="skill-progress-item"
                      key={`technical-${skill.name}`}
                    >
                      <div>
                        <span>
                          {skill.name}
                        </span>

                        <strong>
                          {skill.count} student
                          {skill.count === 1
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

        {/* ================= PROFESSIONAL + TOP SKILLS ================= */}

        <section className="institution-grid">
          {/* PROFESSIONAL SKILLS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  PROFESSIONAL SKILLS
                </p>

                <h2>
                  Soft Skill Profile
                </h2>
              </div>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading professional skills...
                </p>
              ) : professionalSkills.length === 0 ? (
                <p>
                  No professional skill data available
                  yet.
                </p>
              ) : (
                professionalSkills
                  .slice(0, 7)
                  .map((skill) => (
                    <div
                      className="gap-row"
                      key={`professional-${skill.name}`}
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

          {/* TOP SKILLS */}

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">
                  MOST COMMON
                </p>

                <h2>Top Skills</h2>
              </div>
            </div>

            <div className="gap-list">
              {loading ? (
                <p>
                  Loading top skills...
                </p>
              ) : topSkills.length === 0 ? (
                <p>
                  No skill data available.
                </p>
              ) : (
                topSkills
                  .slice(0, 7)
                  .map((skill) => (
                    <div
                      className="gap-row"
                      key={`top-${skill.name}`}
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
        </section>

        {/* ================= SKILL GAPS ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                SKILL GAPS
              </p>

              <h2>Priority Skill Gaps</h2>
            </div>

            <button
              className="view-button"
              onClick={goToSkillGapAnalysis}
            >
              Analyze →
            </button>
          </div>

          <div className="gap-list">
            {loading ? (
              <p>
                Loading skill gaps...
              </p>
            ) : skillGaps.length === 0 ? (
              <p>
                No skill-gap data available yet.
              </p>
            ) : (
              skillGaps
                .slice(0, 10)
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
                      <span>
                        {gap.skill}
                      </span>

                      <strong>
                        {gap.count} student
                        {gap.count === 1
                          ? ""
                          : "s"}{" "}
                        · {percentage}%
                      </strong>
                    </div>
                  );
                })
            )}
          </div>
        </section>

        {/* ================= DEPARTMENT DISTRIBUTION ================= */}

        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                DEPARTMENT ANALYTICS
              </p>

              <h2>
                Skill Distribution by Department
              </h2>
            </div>
          </div>

          <div className="skill-progress-list">
            {loading ? (
              <p>
                Loading department analytics...
              </p>
            ) : departments.length === 0 ? (
              <p>
                No department data available yet.
              </p>
            ) : (
              departments.map((department) => {
                const coverage =
                  department.students > 0
                    ? Math.round(
                        (department.studentsWithSkills /
                          department.students) *
                          100,
                      )
                    : 0;

                return (
                  <div
                    className="skill-progress-item"
                    key={department.department}
                  >
                    <div>
                      <span>
                        {department.department}
                      </span>

                      <strong>
                        {department.studentsWithSkills}/
                        {department.students} students
                        · {coverage}%
                      </strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${coverage}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ================= DATA SUMMARY ================= */}

        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">
                LIVE ANALYTICS
              </p>

              <h2>
                Institution Skill Snapshot
              </h2>
            </div>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Student skill profiles
                </strong>

                <p>
                  {studentsWithSkills} of{" "}
                  {totalStudents} students have
                  recorded skills.
                </p>
              </div>

              <small>
                {skillCoveragePercentage}%
              </small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Technical skill records
                </strong>

                <p>
                  {summary.totalTechnicalRecords ||
                    0}{" "}
                  technical skill records are
                  currently tracked.
                </p>
              </div>

              <small>
                Live
              </small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Professional skill records
                </strong>

                <p>
                  {summary.totalProfessionalRecords ||
                    0}{" "}
                  professional skill records are
                  currently tracked.
                </p>
              </div>

              <small>
                Live
              </small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Skill-gap records
                </strong>

                <p>
                  {totalSkillGaps} skill-gap
                  records are available for
                  institution analysis.
                </p>
              </div>

              <small>
                Live
              </small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SkillAnalytics;