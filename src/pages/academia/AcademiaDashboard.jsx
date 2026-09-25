import { useEffect, useState } from "react";
import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function AcademiaDashboard() {
  const [user, setUser] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [userResponse, opportunityResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/users/me", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),

            fetch("http://localhost:5000/api/opportunities", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),
          ]);

        const userData = await userResponse.json();
        const opportunityData =
          await opportunityResponse.json();

        if (userResponse.ok) {
          setUser(userData.user || userData);
        }

        if (opportunityResponse.ok) {
          setOpportunities(
            Array.isArray(opportunityData)
              ? opportunityData
              : opportunityData.opportunities || []
          );
        }
      } catch (error) {
        console.error(
          "Academia dashboard error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [token]);

  const academiaTypes = [
    "Faculty Internship",
    "Industrial Training",
    "FDP",
    "Research",
    "Consultancy",
    "Live Project",
  ];

  const academiaOpportunities =
    opportunities.filter((opportunity) =>
      academiaTypes.includes(opportunity.type)
    );

  const facultyInternships =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "Faculty Internship"
    );

  const industrialTraining =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "Industrial Training"
    );

  const fdpPrograms =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "FDP"
    );

  const researchProjects =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "Research"
    );

  const consultancy =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "Consultancy"
    );

  const liveProjects =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.type === "Live Project"
    );

  const activeOpportunities =
    academiaOpportunities.filter(
      (opportunity) =>
        opportunity.status === "Open"
    ).length;

  const firstName =
    user?.name?.split(" ")[0] || "Faculty";

  const initials =
    user?.name
      ?.split(" ")
      .map((name) => name[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "FA";

  const getIcon = (index) => {
    const icons = ["◇", "◆", "◈", "♢"];
    return icons[index % icons.length];
  };

  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
      }
    );
  };

  const getStatus = (opportunity) => {
    if (opportunity.status === "Closed") {
      return "Closed";
    }

    if (
      opportunity.deadline &&
      new Date(opportunity.deadline) < new Date()
    ) {
      return "Closed";
    }

    return "Open";
  };

  if (loading) {
    return (
      <div className="academia-page">
        <AcademiaSidebar />

        <main className="academia-main">
          <div
            style={{
              padding: "40px",
              fontSize: "18px",
            }}
          >
            Loading dashboard...
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="academia-page">

      <AcademiaSidebar />

      <main className="academia-main">

        {/* ================= HEADER ================= */}

        <header className="academia-header">

          <div>

            <p className="academia-eyebrow">
              ACADEMIA PORTAL
            </p>

            <h1>
              Welcome back,{" "}
              <span>{firstName}</span>
            </h1>

            <p className="academia-header-text">
              Manage faculty opportunities, industry
              collaborations, research and professional
              development.
            </p>

          </div>


          <div className="academia-profile">

            <div className="academia-avatar">
              {initials}
            </div>

            <div>

              <strong>
                {user?.name || "Faculty Member"}
              </strong>

              <span>
                {user?.department ||
                  "Faculty Member"}
              </span>

            </div>

          </div>

        </header>


        {/* ================= STATS ================= */}

        <section className="academia-stats">

          <div className="academia-stat-card">

            <div className="academia-stat-icon">
              ◇
            </div>

            <div>

              <span>
                Active Opportunities
              </span>

              <strong>
                {activeOpportunities}
              </strong>

              <small>
                Currently open
              </small>

            </div>

          </div>


          <div className="academia-stat-card">

            <div className="academia-stat-icon">
              ◆
            </div>

            <div>

              <span>
                Faculty Internships
              </span>

              <strong>
                {facultyInternships.length}
              </strong>

              <small>
                Industry opportunities
              </small>

            </div>

          </div>


          <div className="academia-stat-card">

            <div className="academia-stat-icon">
              ◈
            </div>

            <div>

              <span>
                Research Projects
              </span>

              <strong>
                {researchProjects.length}
              </strong>

              <small>
                Research opportunities
              </small>

            </div>

          </div>


          <div className="academia-stat-card">

            <div className="academia-stat-icon">
              ♢
            </div>

            <div>

              <span>
                Faculty Programs
              </span>

              <strong>
                {fdpPrograms.length}
              </strong>

              <small>
                FDP opportunities
              </small>

            </div>

          </div>

        </section>


        {/* ================= MAIN GRID ================= */}

        <section className="academia-dashboard-grid">


          {/* ================= FACULTY OPPORTUNITIES ================= */}

          <div className="academia-card academia-opportunities-card">

            <div className="academia-card-header">

              <div>

                <p className="academia-card-label">
                  OPPORTUNITIES
                </p>

                <h2>
                  Faculty Opportunities
                </h2>

              </div>

              <button
                className="academia-text-button"
                onClick={() =>
                  (window.location.href =
                    "/academia/faculty-opportunities")
                }
              >
                View all →
              </button>

            </div>


            <div className="academia-opportunity-list">

              {academiaOpportunities
                .slice(0, 3)
                .map((opportunity, index) => (

                  <div
                    className="academia-opportunity-item"
                    key={opportunity._id}
                  >

                    <div className="academia-item-icon">
                      {getIcon(index)}
                    </div>


                    <div className="academia-item-content">

                      <h3>
                        {opportunity.title}
                      </h3>

                      <p>
                        {opportunity.organization}
                      </p>

                      <span>
                        {opportunity.duration ||
                          "Flexible duration"}
                        {" • "}
                        {opportunity.mode ||
                          "Online"}

                        {opportunity.location
                          ? ` • ${opportunity.location}`
                          : ""}
                      </span>

                    </div>


                    <span
                      className={`academia-status ${
                        getStatus(opportunity) ===
                        "Open"
                          ? "active"
                          : "upcoming"
                      }`}
                    >
                      {getStatus(opportunity)}
                    </span>

                  </div>

                ))}


              {academiaOpportunities.length === 0 && (

                <div className="academia-opportunity-item">

                  <div className="academia-item-content">

                    <h3>
                      No opportunities available
                    </h3>

                    <p>
                      Industry opportunities for
                      academia will appear here.
                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>


          {/* ================= INDUSTRY ENGAGEMENT ================= */}

          <div className="academia-card">

            <div className="academia-card-header">

              <div>

                <p className="academia-card-label">
                  INDUSTRY ENGAGEMENT
                </p>

                <h2>
                  Collaboration Opportunities
                </h2>

              </div>

              <button
                className="academia-text-button"
                onClick={() =>
                  (window.location.href =
                    "/academia/collaboration")
                }
              >
                Explore →
              </button>

            </div>


            <div className="academia-collaboration-list">

              <div className="academia-collaboration-item">

                <div>
                  <strong>
                    Industrial Training
                  </strong>

                  <span>
                    {industrialTraining.length}{" "}
                    available
                  </span>
                </div>

                <b>
                  {industrialTraining.length}
                </b>

              </div>


              <div className="academia-collaboration-item">

                <div>
                  <strong>
                    Live Industry Projects
                  </strong>

                  <span>
                    {liveProjects.length}{" "}
                    available
                  </span>
                </div>

                <b>
                  {liveProjects.length}
                </b>

              </div>


              <div className="academia-collaboration-item">

                <div>
                  <strong>
                    Consultancy
                  </strong>

                  <span>
                    {consultancy.length}{" "}
                    opportunities
                  </span>
                </div>

                <b>
                  {consultancy.length}
                </b>

              </div>

            </div>

          </div>


          {/* ================= RESEARCH ================= */}

          <div className="academia-card">

            <div className="academia-card-header">

              <div>

                <p className="academia-card-label">
                  RESEARCH
                </p>

                <h2>
                  Research Overview
                </h2>

              </div>

              <button
                className="academia-text-button"
                onClick={() =>
                  (window.location.href =
                    "/academia/research")
                }
              >
                View projects →
              </button>

            </div>


            <div className="academia-research-content">

              {researchProjects.length === 0 ? (

                <p>
                  No research opportunities have
                  been posted yet.
                </p>

              ) : (

                researchProjects
                  .slice(0, 3)
                  .map((project, index) => {

                    const percentage =
                      Math.min(
                        100,
                        40 + index * 20
                      );

                    return (
                      <div
                        className="academia-progress-row"
                        key={project._id}
                      >

                        <div>

                          <span>
                            {project.title}
                          </span>

                          <strong>
                            {percentage}%
                          </strong>

                        </div>

                        <div className="academia-progress">

                          <div
                            className="academia-progress-fill"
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

          </div>


          {/* ================= PROFESSIONAL DEVELOPMENT ================= */}

          <div className="academia-card">

            <div className="academia-card-header">

              <div>

                <p className="academia-card-label">
                  PROFESSIONAL DEVELOPMENT
                </p>

                <h2>
                  Upcoming Programs
                </h2>

              </div>

              <button
                className="academia-text-button"
                onClick={() =>
                  (window.location.href =
                    "/academia/fdp-training")
                }
              >
                View all →
              </button>

            </div>


            <div className="academia-program-list">

              {[
                ...fdpPrograms,
                ...industrialTraining,
              ]
                .slice(0, 3)
                .map((program) => {

                  return (
                    <div
                      className="academia-program-item"
                      key={program._id}
                    >

                      <div className="academia-program-date">

                        <strong>
                          {program.deadline
                            ? new Date(
                                program.deadline
                              ).getDate()
                            : "--"}
                        </strong>

                        <span>
                          {program.deadline
                            ? new Date(
                                program.deadline
                              )
                                .toLocaleDateString(
                                  "en-IN",
                                  {
                                    month: "short",
                                  }
                                )
                                .toUpperCase()
                            : "---"}
                        </span>

                      </div>


                      <div>

                        <h3>
                          {program.title}
                        </h3>

                        <p>
                          {program.type}
                        </p>

                      </div>

                    </div>
                  );
                })}


              {fdpPrograms.length === 0 &&
                industrialTraining.length === 0 && (

                  <div className="academia-program-item">

                    <div>

                      <h3>
                        No programs available
                      </h3>

                      <p>
                        New FDP and training programs
                        will appear here.
                      </p>

                    </div>

                  </div>

                )}

            </div>

          </div>

        </section>


        {/* ================= BOTTOM SECTION ================= */}

        <section className="academia-bottom-grid">


          {/* Recent activity */}

          <div className="academia-card">

            <div className="academia-card-header">

              <div>

                <p className="academia-card-label">
                  RECENT ACTIVITY
                </p>

                <h2>
                  Latest Opportunities
                </h2>

              </div>

            </div>


            <div className="academia-activity-list">

              {academiaOpportunities
                .slice(0, 3)
                .map((opportunity) => (

                  <div
                    className="academia-activity"
                    key={opportunity._id}
                  >

                    <span className="academia-activity-dot" />

                    <div>

                      <strong>
                        {opportunity.title}
                      </strong>

                      <p>
                        {opportunity.organization}{" "}
                        posted a{" "}
                        {opportunity.type?.toLowerCase()}{" "}
                        opportunity.
                      </p>

                      <small>
                        {opportunity.createdAt
                          ? new Date(
                              opportunity.createdAt
                            ).toLocaleDateString(
                              "en-IN"
                            )
                          : "Recently"}
                      </small>

                    </div>

                  </div>

                ))}


              {academiaOpportunities.length === 0 && (

                <div className="academia-activity">

                  <span className="academia-activity-dot" />

                  <div>

                    <strong>
                      No recent activity
                    </strong>

                    <p>
                      New industry opportunities
                      will appear here.
                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>


          {/* Impact */}

          <div className="academia-card academia-impact-card">

            <p className="academia-card-label">
              ACADEMIA × INDUSTRY
            </p>

            <h2>
              Connecting faculty expertise
              with industry needs.
            </h2>

            <p>
              Build meaningful partnerships through
              internships, research, mentorship,
              workshops and real-world projects.
            </p>

            <button
              className="academia-primary-button"
              onClick={() =>
                (window.location.href =
                  "/academia/collaboration")
              }
            >
              Explore Collaboration →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AcademiaDashboard;