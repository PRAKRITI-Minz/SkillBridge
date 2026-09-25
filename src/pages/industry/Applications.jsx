import { useEffect, useMemo, useState } from "react";
import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const [updatingId, setUpdatingId] = useState(null);

  // ==========================================
  // FETCH RECEIVED APPLICATIONS
  // ==========================================

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/applications/received",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch applications."
        );
      }

      setApplications(data.applications || []);
    } catch (err) {
      console.error("Applications error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // ==========================================
  // CALCULATE MATCH
  // ==========================================

  const calculateMatch = (studentSkills, requiredSkills) => {
    if (!requiredSkills || requiredSkills.length === 0) {
      return {
        percentage: 0,
        matched: [],
        missing: [],
      };
    }

    const studentSkillNames = (studentSkills || []).map(
      (skill) =>
        skill.name?.toLowerCase().trim()
    );

    const matched = [];
    const missing = [];

    requiredSkills.forEach((requiredSkill) => {
      const normalized =
        requiredSkill.toLowerCase().trim();

      if (studentSkillNames.includes(normalized)) {
        matched.push(requiredSkill);
      } else {
        missing.push(requiredSkill);
      }
    });

    const percentage = Math.round(
      (matched.length / requiredSkills.length) * 100
    );

    return {
      percentage,
      matched,
      missing,
    };
  };

  // ==========================================
  // UPDATE APPLICATION STATUS
  // ==========================================

  const updateStatus = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update application."
        );
      }

      // Update UI immediately
      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application._id === applicationId
            ? {
                ...application,
                status: newStatus,
              }
            : application
        )
      );
    } catch (err) {
      console.error("Status update error:", err);
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // ==========================================
  // FILTER APPLICATIONS
  // ==========================================

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const student = application.student || {};
      const opportunity = application.opportunity || {};

      const searchText = search.toLowerCase();

      const matchesSearch =
        student.name
          ?.toLowerCase()
          .includes(searchText) ||
        student.email
          ?.toLowerCase()
          .includes(searchText) ||
        opportunity.title
          ?.toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "All Status" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  // ==========================================
  // STATS
  // ==========================================

  const totalApplications =
    applications.length;

  const underReview =
    applications.filter(
      (application) =>
        application.status === "Applied"
    ).length;

  const shortlisted =
    applications.filter(
      (application) =>
        application.status === "Shortlisted"
    ).length;

  const selected =
    applications.filter(
      (application) =>
        application.status === "Selected"
    ).length;

  // ==========================================
  // STATUS CLASS
  // ==========================================

  const getStatusClass = (status) => {
    if (status === "Shortlisted") {
      return "active";
    }

    if (status === "Selected") {
      return "active";
    }

    if (status === "Rejected") {
      return "rejected";
    }

    return "review";
  };

  return (
    <div className="industry-page">

      <IndustrySidebar />

      <main className="industry-main">

        {/* ================= HEADER ================= */}

        <header className="industry-header">

          <div>

            <p className="industry-eyebrow">
              RECRUITMENT
            </p>

            <h1>
              Applications
            </h1>

            <p>
              Review candidates, compare skills and manage
              your recruitment pipeline.
            </p>

          </div>

          <button className="industry-view-button">
            Applications: {totalApplications}
          </button>

        </header>


        {/* ================= ERROR ================= */}

        {error && (
          <div
            className="industry-card"
            style={{ marginBottom: "20px" }}
          >
            <p>
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}


        {/* ================= APPLICATION STATS ================= */}

        <section className="industry-stats">

          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◯
            </span>

            <div>

              <p>
                Total Applications
              </p>

              <h2>
                {totalApplications}
              </h2>

              <small>
                Received applications
              </small>

            </div>

          </div>


          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◇
            </span>

            <div>

              <p>
                Under Review
              </p>

              <h2>
                {underReview}
              </h2>

              <small>
                Awaiting screening
              </small>

            </div>

          </div>


          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◆
            </span>

            <div>

              <p>
                Shortlisted
              </p>

              <h2>
                {shortlisted}
              </h2>

              <small>
                Moved to next stage
              </small>

            </div>

          </div>


          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ✓
            </span>

            <div>

              <p>
                Selected
              </p>

              <h2>
                {selected}
              </h2>

              <small>
                Offers extended
              </small>

            </div>

          </div>

        </section>


        {/* ================= APPLICATION REVIEW ================= */}

        <section className="industry-card">

          <div className="industry-card-header">

            <div>

              <p className="industry-card-label">
                CANDIDATES
              </p>

              <h2>
                Application Review
              </h2>

            </div>

          </div>


          {/* FILTERS */}

          <div className="industry-filter-row">

            <input
              type="text"
              placeholder="Search candidates..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />


            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >
              <option>
                All Status
              </option>

              <option>
                Applied
              </option>

              <option>
                Shortlisted
              </option>

              <option>
                Interview
              </option>

              <option>
                Selected
              </option>

              <option>
                Rejected
              </option>
            </select>

          </div>


          {/* APPLICATION LIST */}

          <div className="industry-application-list">

            {loading ? (

              <div className="industry-application-row">
                <strong>
                  Loading applications...
                </strong>
              </div>

            ) : filteredApplications.length === 0 ? (

              <div className="industry-application-row">
                <strong>
                  No applications found.
                </strong>
              </div>

            ) : (

              filteredApplications.map(
                (application) => {

                  const student =
                    application.student || {};

                  const opportunity =
                    application.opportunity || {};

                  const match =
                    calculateMatch(
                      student.skills,
                      opportunity.skillsRequired
                    );

                  const initials =
                    student.name
                      ?.charAt(0)
                      ?.toUpperCase() || "?";

                  return (
                    <div
                      className="industry-application-row"
                      key={application._id}
                    >

                      {/* AVATAR */}

                      <div className="industry-candidate-avatar">
                        {initials}
                      </div>


                      {/* CANDIDATE */}

                      <div className="industry-candidate-info">

                        <strong>
                          {student.name ||
                            "Student"}
                        </strong>

                        <span>
                          {opportunity.title ||
                            "Opportunity"}
                        </span>

                      </div>


                      {/* INSTITUTION */}

                      <div className="industry-candidate-detail">

                        <span>
                          Institution
                        </span>

                        <strong>
                          {student.institution ||
                            "Not provided"}
                        </strong>

                      </div>


                      {/* DEPARTMENT */}

                      <div className="industry-candidate-detail">

                        <span>
                          Department
                        </span>

                        <strong>
                          {student.department ||
                            "Not provided"}
                        </strong>

                      </div>


                      {/* SKILLS */}

                      <div className="industry-candidate-detail industry-skills">

                        <span>
                          Skills
                        </span>

                        <strong>
                          {student.skills?.length
                            ? student.skills
                                .map(
                                  (skill) =>
                                    skill.name
                                )
                                .join(", ")
                            : "No skills added"}
                        </strong>

                      </div>


                      {/* MATCH */}

                      <div className="industry-match-score">

                        <span>
                          Match
                        </span>

                        <strong>
                          {match.percentage}%
                        </strong>

                      </div>


                      {/* STATUS */}

                      <span
                        className={`industry-status ${getStatusClass(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>


                      {/* ACTIONS */}

                      <div
                        style={{
                          display: "flex",
                          gap: "6px",
                          flexWrap: "wrap",
                        }}
                      >

                        {application.status ===
                          "Applied" && (

                          <button
                            className="industry-candidate-button"
                            disabled={
                              updatingId ===
                              application._id
                            }
                            onClick={() =>
                              updateStatus(
                                application._id,
                                "Shortlisted"
                              )
                            }
                          >
                            {updatingId ===
                            application._id
                              ? "..."
                              : "Shortlist"}
                          </button>

                        )}


                        {application.status ===
                          "Shortlisted" && (

                          <button
                            className="industry-candidate-button"
                            disabled={
                              updatingId ===
                              application._id
                            }
                            onClick={() =>
                              updateStatus(
                                application._id,
                                "Interview"
                              )
                            }
                          >
                            {updatingId ===
                            application._id
                              ? "..."
                              : "Interview"}
                          </button>

                        )}


                        {application.status ===
                          "Interview" && (

                          <button
                            className="industry-candidate-button"
                            disabled={
                              updatingId ===
                              application._id
                            }
                            onClick={() =>
                              updateStatus(
                                application._id,
                                "Selected"
                              )
                            }
                          >
                            {updatingId ===
                            application._id
                              ? "..."
                              : "Select"}
                          </button>

                        )}


                        {(application.status ===
                          "Applied" ||
                          application.status ===
                            "Shortlisted" ||
                          application.status ===
                            "Interview") && (

                          <button
                            className="industry-candidate-button"
                            disabled={
                              updatingId ===
                              application._id
                            }
                            onClick={() =>
                              updateStatus(
                                application._id,
                                "Rejected"
                              )
                            }
                          >
                            Reject
                          </button>

                        )}

                      </div>

                    </div>
                  );
                }
              )

            )}

          </div>

        </section>


        {/* ================= RECRUITMENT PIPELINE ================= */}

        <section className="industry-card">

          <div className="industry-card-header">

            <div>

              <p className="industry-card-label">
                RECRUITMENT PIPELINE
              </p>

              <h2>
                Application Progress
              </h2>

            </div>

          </div>


          <div className="industry-pipeline">

            <div>

              <span className="pipeline-number">
                {totalApplications}
              </span>

              <span className="pipeline-label">
                Applications Received
              </span>

            </div>


            <div>

              <span className="pipeline-number">
                {underReview}
              </span>

              <span className="pipeline-label">
                Under Review
              </span>

            </div>


            <div>

              <span className="pipeline-number">
                {shortlisted}
              </span>

              <span className="pipeline-label">
                Shortlisted
              </span>

            </div>


            <div>

              <span className="pipeline-number">
                {selected}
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

export default Applications;