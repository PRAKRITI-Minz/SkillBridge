import { useEffect, useState } from "react";
import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function IndustryDashboard() {
  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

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
            "Failed to fetch opportunities"
        );
      }

      if (!applicationsResponse.ok) {
        throw new Error(
          applicationsData.message ||
            "Failed to fetch applications"
        );
      }

      setOpportunities(
        opportunitiesData.opportunities || []
      );

      setApplications(
        applicationsData.applications || []
      );
    } catch (error) {
      console.error(
        "Industry dashboard error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const activeOpportunities =
    opportunities.filter(
      (opportunity) =>
        opportunity.status === "Open"
    );

  const totalApplications =
    applications.length;

  const shortlisted =
    applications.filter(
      (application) =>
        application.status ===
          "Shortlisted" ||
        application.status ===
          "Interview" ||
        application.status ===
          "Selected"
    ).length;

  const interviewed =
    applications.filter(
      (application) =>
        application.status === "Interview" ||
        application.status === "Selected"
    ).length;

  const selected =
    applications.filter(
      (application) =>
        application.status === "Selected"
    ).length;

  const applied =
    applications.filter(
      (application) =>
        application.status === "Applied"
    ).length;

  const matchingProfiles =
    applications.filter(
      (application) =>
        application.student?.skills?.length > 0
    ).length;

  const getProgress = (value) => {
    if (totalApplications === 0) {
      return 0;
    }

    return Math.min(
      100,
      Math.round(
        (value / totalApplications) * 100
      )
    );
  };

  const getInitial = (name) => {
    if (!name) {
      return "I";
    }

    return name
      .charAt(0)
      .toUpperCase();
  };

  const getTimeAgo = (date) => {
    if (!date) {
      return "";
    }

    const difference =
      Date.now() -
      new Date(date).getTime();

    const minutes = Math.floor(
      difference / (1000 * 60)
    );

    const hours = Math.floor(
      minutes / 60
    );

    const days = Math.floor(
      hours / 24
    );

    if (days > 0) {
      return `${days} day${
        days > 1 ? "s" : ""
      } ago`;
    }

    if (hours > 0) {
      return `${hours} hour${
        hours > 1 ? "s" : ""
      } ago`;
    }

    if (minutes > 0) {
      return `${minutes} minute${
        minutes > 1 ? "s" : ""
      } ago`;
    }

    return "Just now";
  };

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">

        {/* Header */}
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">
              INDUSTRY PORTAL
            </p>

            <h1>
              Industry Dashboard
            </h1>

            <p>
              Connect with skilled talent,
              manage opportunities and build
              meaningful academia-industry
              collaborations.
            </p>
          </div>

          <div className="industry-profile">
            <div className="industry-avatar">
              {getInitial(user.name)}
            </div>

            <div>
              <strong>
                {user.name ||
                  "Industry Admin"}
              </strong>

              <span>
                {user.role ||
                  "Industry"}
              </span>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="industry-stats">

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ▤
            </span>

            <div>
              <p>
                Active Opportunities
              </p>

              <h2>
                {loading
                  ? "..."
                  : activeOpportunities.length}
              </h2>

              <small>
                Open internships & jobs
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◯
            </span>

            <div>
              <p>
                Total Applications
              </p>

              <h2>
                {loading
                  ? "..."
                  : totalApplications}
              </h2>

              <small>
                Applications received
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◇
            </span>

            <div>
              <p>
                Shortlisted Candidates
              </p>

              <h2>
                {loading
                  ? "..."
                  : shortlisted}
              </h2>

              <small>
                Hiring pipeline
              </small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◆
            </span>

            <div>
              <p>
                Selected Candidates
              </p>

              <h2>
                {loading
                  ? "..."
                  : selected}
              </h2>

              <small>
                Successfully selected
              </small>
            </div>
          </div>

        </section>

        {/* Recruitment Overview */}
        <section className="industry-grid">

          <div className="industry-card">

            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  RECRUITMENT
                </p>

                <h2>
                  Hiring Overview
                </h2>
              </div>

              <button
                className="industry-view-button"
                onClick={() =>
                  (window.location.href =
                    "/industry/applications")
                }
              >
                View Applications →
              </button>
            </div>

            <div className="industry-progress-list">

              <div className="industry-progress-item">
                <div>
                  <span>
                    Applications Received
                  </span>

                  <strong>
                    {totalApplications}
                  </strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{
                      width: `${getProgress(
                        totalApplications
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>
                    Shortlisted
                  </span>

                  <strong>
                    {shortlisted}
                  </strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{
                      width: `${getProgress(
                        shortlisted
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>
                    Interviewed
                  </span>

                  <strong>
                    {interviewed}
                  </strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{
                      width: `${getProgress(
                        interviewed
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="industry-progress-item">
                <div>
                  <span>
                    Selected
                  </span>

                  <strong>
                    {selected}
                  </strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{
                      width: `${getProgress(
                        selected
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

            </div>
          </div>

          {/* Candidate Pipeline */}
          <div className="industry-card">

            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  TALENT
                </p>

                <h2>
                  Candidate Pipeline
                </h2>
              </div>

              <button
                className="industry-view-button"
                onClick={() =>
                  (window.location.href =
                    "/industry/candidates")
                }
              >
                Find Candidates →
              </button>
            </div>

            <div className="industry-pipeline">

              <div>
                <span className="pipeline-number">
                  {matchingProfiles}
                </span>

                <span className="pipeline-label">
                  Matching Profiles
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
                  {interviewed}
                </span>

                <span className="pipeline-label">
                  Interviews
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
          </div>

        </section>

        {/* Opportunities */}
        <section className="industry-card">

          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                OPPORTUNITIES
              </p>

              <h2>
                Active Opportunities
              </h2>
            </div>

            <button
              className="industry-view-button"
              onClick={() =>
                (window.location.href =
                  "/industry/manage-opportunities")
              }
            >
              Manage All →
            </button>
          </div>

          <div className="industry-opportunity-list">

            {loading ? (
              <p>
                Loading opportunities...
              </p>
            ) : activeOpportunities.length ===
              0 ? (
              <p>
                No active opportunities.
              </p>
            ) : (
              activeOpportunities
                .slice(0, 5)
                .map((opportunity) => {

                  const opportunityApplications =
                    applications.filter(
                      (application) =>
                        application.opportunity
                          ?._id ===
                        opportunity._id
                    ).length;

                  return (
                    <div
                      className="industry-opportunity-row"
                      key={opportunity._id}
                    >

                      <div className="industry-opportunity-icon">
                        {getInitial(
                          opportunity.title
                        )}
                      </div>

                      <div>
                        <strong>
                          {opportunity.title}
                        </strong>

                        <span>
                          {opportunity.duration ||
                            "Flexible"}{" "}
                          ·{" "}
                          {opportunity.mode ||
                            "Not specified"}{" "}
                          ·{" "}
                          {opportunity.type}
                        </span>
                      </div>

                      <small>
                        {opportunityApplications}{" "}
                        Applications
                      </small>

                    </div>
                  );
                })
            )}

          </div>
        </section>

        {/* Skill Demand + Collaboration */}
        <section className="industry-grid">

          <div className="industry-card">

            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  SKILL DEMAND
                </p>

                <h2>
                  Skills in Current Applications
                </h2>
              </div>

              <button
                className="industry-view-button"
                onClick={() =>
                  (window.location.href =
                    "/industry/candidates")
                }
              >
                Candidate Search →
              </button>
            </div>

            <div className="industry-gap-list">

              {(() => {
                const skillCounts = {};

                applications.forEach(
                  (application) => {
                    const skills =
                      application.student
                        ?.skills || [];

                    skills.forEach((skill) => {
                      const name =
                        skill.name;

                      skillCounts[name] =
                        (skillCounts[name] ||
                          0) + 1;
                    });
                  }
                );

                const sortedSkills =
                  Object.entries(
                    skillCounts
                  )
                    .sort(
                      (a, b) =>
                        b[1] - a[1]
                    )
                    .slice(0, 5);

                if (
                  sortedSkills.length ===
                  0
                ) {
                  return (
                    <div>
                      <span>
                        No skill data yet
                      </span>

                      <strong>—</strong>
                    </div>
                  );
                }

                const maxCount =
                  sortedSkills[0][1];

                return sortedSkills.map(
                  ([skill, count]) => (
                    <div key={skill}>
                      <span>
                        {skill}
                      </span>

                      <strong>
                        {Math.round(
                          (count /
                            maxCount) *
                            100
                        )}
                        %
                      </strong>
                    </div>
                  )
                );
              })()}

            </div>
          </div>

          {/* Collaboration */}
          <div className="industry-card">

            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  COLLABORATION
                </p>

                <h2>
                  Academia Engagement
                </h2>
              </div>

              <button className="industry-view-button">
                Explore →
              </button>
            </div>

            <div className="industry-gap-list">

              <div>
                <span>
                  Live Projects
                </span>

                <strong>
                  —
                </strong>
              </div>

              <div>
                <span>
                  Mentorship Programs
                </span>

                <strong>
                  —
                </strong>
              </div>

              <div>
                <span>
                  Workshops
                </span>

                <strong>
                  —
                </strong>
              </div>

              <div>
                <span>
                  Research Projects
                </span>

                <strong>
                  —
                </strong>
              </div>

              <div>
                <span>
                  Innovation Challenges
                </span>

                <strong>
                  —
                </strong>
              </div>

            </div>
          </div>

        </section>

        {/* Recent Activity */}
        <section className="industry-card industry-activity-card">

          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">
                RECENT ACTIVITY
              </p>

              <h2>
                Industry Updates
              </h2>
            </div>

            <button
              className="industry-view-button"
              onClick={() =>
                (window.location.href =
                  "/industry/applications")
              }
            >
              View All →
            </button>
          </div>

          <div className="industry-activity-list">

            {applications.length === 0 ? (
              <div className="industry-activity-row">
                <span className="industry-activity-dot"></span>

                <div>
                  <strong>
                    No applications yet
                  </strong>

                  <p>
                    Application activity will
                    appear here.
                  </p>
                </div>
              </div>
            ) : (
              [...applications]
                .sort(
                  (a, b) =>
                    new Date(b.updatedAt) -
                    new Date(a.updatedAt)
                )
                .slice(0, 4)
                .map((application) => (
                  <div
                    className="industry-activity-row"
                    key={application._id}
                  >
                    <span className="industry-activity-dot"></span>

                    <div>
                      <strong>
                        {application.student
                          ?.name ||
                          "Student"}{" "}
                        —{" "}
                        {application.status}
                      </strong>

                      <p>
                        {application.opportunity
                          ?.title ||
                          "Opportunity"}
                      </p>
                    </div>

                    <small>
                      {getTimeAgo(
                        application.updatedAt ||
                          application.createdAt
                      )}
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

export default IndustryDashboard;