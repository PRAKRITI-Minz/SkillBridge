import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function ApplicationTracker() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH APPLICATIONS + MATCH DATA
  // ==========================================

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [applicationsResponse, recommendationsResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/applications/my", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),

            fetch("http://localhost:5000/api/recommendations/student", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),
          ]);

        const applicationsData =
          await applicationsResponse.json();

        const recommendationsData =
          await recommendationsResponse.json();

        if (!applicationsResponse.ok) {
          throw new Error(
            applicationsData.message ||
              "Failed to fetch applications."
          );
        }

        if (!recommendationsResponse.ok) {
          throw new Error(
            recommendationsData.message ||
              "Failed to fetch recommendations."
          );
        }

        setApplications(
          applicationsData.applications || []
        );

        setRecommendations(
          recommendationsData.recommendations || []
        );
      } catch (err) {
        console.error("Application tracker error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ==========================================
  // GET MATCH PERCENTAGE
  // ==========================================

  const getMatchPercentage = (opportunityId) => {
    const recommendation = recommendations.find(
      (item) =>
        item.opportunity?._id === opportunityId
    );

    return recommendation?.matchPercentage ?? null;
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // ==========================================
  // STATUS CLASS
  // ==========================================

  const getStatusClass = (status) => {
    switch (status) {
      case "Shortlisted":
        return "shortlisted";

      case "Interview":
        return "shortlisted";

      case "Selected":
        return "shortlisted";

      case "Rejected":
        return "review";

      default:
        return "applied";
    }
  };

  // ==========================================
  // STATUS LABEL
  // ==========================================

  const getStatusLabel = (status) => {
    switch (status) {
      case "Applied":
        return "Applied";

      case "Shortlisted":
        return "Shortlisted";

      case "Interview":
        return "Interview";

      case "Selected":
        return "Selected";

      case "Rejected":
        return "Rejected";

      default:
        return status || "Applied";
    }
  };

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

  const interviews =
    applications.filter(
      (application) =>
        application.status === "Interview"
    ).length;

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="student-dashboard">

        <StudentSidebar />

        <main className="student-main">

          <section className="student-section">

            <h2>
              Loading applications...
            </h2>

            <p>
              Fetching your application activity.
            </p>

          </section>

        </main>

      </div>
    );
  }

  return (
    <div className="student-dashboard">

      <StudentSidebar />

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>

            <p className="student-eyebrow">
              APPLICATIONS
            </p>

            <h1>
              Track your <span>applications.</span>
            </h1>

            <p className="student-header-description">
              Keep track of your internship and placement
              applications from submission to final outcome.
            </p>

          </div>

        </header>


        {/* ================= ERROR ================= */}

        {error && (
          <section className="student-section">

            <div className="student-recommendation-banner">

              <div>

                <p className="student-label">
                  ERROR
                </p>

                <h2>
                  Unable to load applications
                </h2>

                <p>
                  {error}
                </p>

              </div>

            </div>

          </section>
        )}


        {/* ================= APPLICATION SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>

              <p className="student-label">
                APPLICATION OVERVIEW
              </p>

              <h2>
                Your application activity
              </h2>

            </div>

          </div>


          <div className="student-stats">

            <div className="student-stat-card">

              <span>
                TOTAL APPLICATIONS
              </span>

              <strong>
                {totalApplications}
              </strong>

              <small>
                Internships & jobs
              </small>

            </div>


            <div className="student-stat-card">

              <span>
                UNDER REVIEW
              </span>

              <strong>
                {underReview}
              </strong>

              <small>
                Awaiting employer response
              </small>

            </div>


            <div className="student-stat-card">

              <span>
                SHORTLISTED
              </span>

              <strong>
                {shortlisted}
              </strong>

              <small>
                Moved to next stage
              </small>

            </div>


            <div className="student-stat-card">

              <span>
                INTERVIEWS
              </span>

              <strong>
                {interviews}
              </strong>

              <small>
                Current interview stage
              </small>

            </div>

          </div>

        </section>


        {/* ================= APPLICATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>

              <p className="student-label">
                MY APPLICATIONS
              </p>

              <h2>
                Track application status
              </h2>

            </div>

            <button
              className="student-action"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
            >
              All Applications ↑
            </button>

          </div>


          <div className="student-applications">

            {applications.length === 0 ? (

              <div className="student-application-row">

                <div>

                  <strong>
                    No applications yet
                  </strong>

                  <p>
                    Explore recommended opportunities
                    and apply to start tracking your
                    applications.
                  </p>

                </div>

                <button
                  className="student-application-view"
                  onClick={() =>
                    navigate("/student/opportunities")
                  }
                >
                  Find Opportunities →
                </button>

              </div>

            ) : (

              applications.map(
                (application, index) => {

                  const opportunity =
                    application.opportunity || {};

                  const opportunityId =
                    opportunity._id ||
                    application.opportunity;

                  const matchPercentage =
                    getMatchPercentage(
                      opportunityId
                    );

                  return (
                    <div
                      className="student-application-row"
                      key={application._id}
                    >

                      {/* COMPANY */}

                      <div className="student-application-company">

                        <div className="student-card-icon">
                          {index % 3 === 0
                            ? "◇"
                            : index % 3 === 1
                            ? "◈"
                            : "▣"}
                        </div>

                        <div>

                          <strong>
                            {opportunity.title ||
                              "Opportunity"}
                          </strong>

                          <small>
                            {opportunity.organization ||
                              "Organization"}
                          </small>

                        </div>

                      </div>


                      {/* INFO */}

                      <div className="student-application-info">

                        <span>
                          Applied on{" "}
                          {formatDate(
                            application.createdAt
                          )}
                        </span>

                        <span>
                          {matchPercentage !== null
                            ? `${matchPercentage}% Match`
                            : "Match unavailable"}
                        </span>

                      </div>


                      {/* STATUS */}

                      <span
                        className={`student-status ${getStatusClass(
                          application.status
                        )}`}
                      >
                        {getStatusLabel(
                          application.status
                        )}
                      </span>


                      {/* VIEW */}

                      <button
                        className="student-application-view"
                        onClick={() =>
                          navigate(
                            "/student/opportunities"
                          )
                        }
                      >
                        View →
                      </button>

                    </div>
                  );
                }
              )

            )}

          </div>

        </section>


        {/* ================= APPLICATION TIMELINE ================= */}

        {applications.length > 0 && (

          <section className="student-section">

            <div className="student-section-heading">

              <div>

                <p className="student-label">
                  APPLICATION TIMELINE
                </p>

                <h2>
                  Recent application activity
                </h2>

              </div>

            </div>


            <div className="student-application-timeline">

              {applications
                .slice(0, 5)
                .map((application) => {

                  const opportunity =
                    application.opportunity || {};

                  const status =
                    application.status ||
                    "Applied";

                  return (
                    <div
                      className="student-timeline-item"
                      key={`timeline-${application._id}`}
                    >

                      <div className="student-timeline-dot">
                        ✓
                      </div>

                      <div>

                        <strong>
                          {status === "Applied"
                            ? "Application submitted"
                            : `Application ${status.toLowerCase()}`}
                        </strong>

                        <p>
                          {opportunity.title ||
                            "Opportunity"}{" "}
                          —{" "}
                          {opportunity.organization ||
                            "Organization"}
                        </p>

                        <small>
                          {formatDate(
                            application.updatedAt ||
                              application.createdAt
                          )}
                        </small>

                      </div>

                    </div>
                  );
                })}

            </div>

          </section>

        )}


        {/* ================= UPCOMING INTERVIEW ================= */}

        {applications.some(
          (application) =>
            application.status === "Interview"
        ) && (

          <section className="student-section">

            <div className="student-interview-card">

              <div>

                <p className="student-label">
                  CURRENT INTERVIEW STAGE
                </p>

                {(() => {

                  const interviewApplication =
                    applications.find(
                      (application) =>
                        application.status ===
                        "Interview"
                    );

                  const opportunity =
                    interviewApplication?.opportunity ||
                    {};

                  return (
                    <>
                      <h2>
                        {opportunity.title ||
                          "Interview opportunity"}
                      </h2>

                      <p>
                        {opportunity.organization ||
                          "Organization"}
                      </p>

                      <div className="student-interview-details">

                        <span>
                          Interview stage
                        </span>

                        <span>
                          Status: Interview
                        </span>

                      </div>
                    </>
                  );

                })()}

              </div>

            </div>

          </section>

        )}


        {/* ================= APPLICATION INSIGHT ================= */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                APPLICATION INSIGHT
              </p>

              <h2>
                Improve your profile to unlock more opportunities
              </h2>

              <p>
                SkillBridge compares your skills with
                real opportunity requirements. Keep
                improving the skills identified as gaps
                to increase your future matches.
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/student/skills")
              }
            >
              Improve Skills →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ApplicationTracker;