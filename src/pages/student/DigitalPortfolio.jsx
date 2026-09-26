import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const API_BASE = "http://localhost:5000/api";

function DigitalPortfolio() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  // ==========================================
  // ACHIEVEMENT MODAL
  // ==========================================

  const [showAchievementModal, setShowAchievementModal] =
    useState(false);

  const [editingAchievementIndex, setEditingAchievementIndex] =
    useState(null);

  const [achievementForm, setAchievementForm] =
    useState({
      title: "",
      description: "",
      date: "",
    });

  // ==========================================
  // LINKS MODAL
  // ==========================================

  const [showLinksModal, setShowLinksModal] =
    useState(false);

  const [linksForm, setLinksForm] = useState({
    github: "",
    linkedin: "",
    portfolio: "",
  });

  // ==========================================
  // VISIBILITY
  // ==========================================

  const [portfolioVisibility, setPortfolioVisibility] =
    useState("Private");

  // ==========================================
  // FETCH PORTFOLIO DATA
  // ==========================================

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("You are not logged in.");
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [
          profileResponse,
          assessmentResponse,
          applicationsResponse,
        ] = await Promise.all([
          fetch(`${API_BASE}/users/me`, {
            headers,
          }),

          fetch(`${API_BASE}/assessments/result`, {
            headers,
          }),

          fetch(`${API_BASE}/applications/my`, {
            headers,
          }),
        ]);

        const profileData =
          await profileResponse.json();

        if (!profileResponse.ok) {
          throw new Error(
            profileData.message ||
              "Failed to load profile."
          );
        }

        let assessmentData = null;

        if (assessmentResponse.ok) {
          assessmentData =
            await assessmentResponse.json();
        }

        let applicationsData = [];

        if (applicationsResponse.ok) {
          const data =
            await applicationsResponse.json();

          applicationsData = Array.isArray(data)
            ? data
            : data.applications || [];
        }

        const currentUser =
          profileData.user || profileData;

        setProfile(currentUser);
        setAssessment(assessmentData);
        setApplications(applicationsData);

        setPortfolioVisibility(
          currentUser.portfolioVisibility ||
            "Private"
        );

        setLinksForm({
          github:
            currentUser.professionalLinks
              ?.github || "",

          linkedin:
            currentUser.professionalLinks
              ?.linkedin || "",

          portfolio:
            currentUser.professionalLinks
              ?.portfolio || "",
        });
      } catch (err) {
        console.error(
          "Portfolio fetch error:",
          err
        );

        setError(
          err.message ||
            "Failed to load portfolio."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, []);

  // ==========================================
  // SAFE DATA
  // ==========================================

  const skills = profile?.skills || [];
  const softSkills = profile?.softSkills || [];
  const projects = profile?.projects || [];
  const certifications =
    profile?.certifications || [];
  const achievements =
    profile?.achievements || [];
  const interests =
    profile?.interests || [];
  const skillGaps =
    profile?.skillGaps || [];

  // ==========================================
  // ASSESSMENT DATA
  // ==========================================

  const assessmentTechnicalSkills =
    useMemo(() => {
      return assessment?.technicalSkills || [];
    }, [assessment]);

  const assessmentProfessionalSkills =
    useMemo(() => {
      return assessment?.professionalSkills || [];
    }, [assessment]);

  // ==========================================
  // PORTFOLIO SKILLS
  // ==========================================

  const portfolioSkills = useMemo(() => {
    if (assessmentTechnicalSkills.length > 0) {
      return assessmentTechnicalSkills;
    }

    return skills.map((skill) => ({
      name: skill.name,
      level: skill.level || "Beginner",
      score: getScoreFromLevel(skill.level),
    }));
  }, [
    assessmentTechnicalSkills,
    skills,
  ]);

  // ==========================================
  // SELECTED APPLICATIONS
  // ==========================================

  const selectedApplications = useMemo(() => {
    return applications.filter(
      (application) =>
        application.status === "Selected"
    );
  }, [applications]);

  // ==========================================
  // PORTFOLIO COMPLETION
  // ==========================================

  const portfolioCompletion = useMemo(() => {
    const checks = [
      Boolean(profile?.name),
      Boolean(profile?.institution),
      Boolean(profile?.department),
      Boolean(profile?.bio),
      skills.length > 0,
      projects.length > 0,
      certifications.length > 0,
      achievements.length > 0,
      Boolean(
        profile?.professionalLinks?.github ||
          profile?.professionalLinks?.linkedin ||
          profile?.professionalLinks?.portfolio
      ),
      Boolean(profile?.assessmentCompleted),
    ];

    const completed =
      checks.filter(Boolean).length;

    return Math.round(
      (completed / checks.length) * 100
    );
  }, [
    profile,
    skills.length,
    projects.length,
    certifications.length,
    achievements.length,
  ]);

  // ==========================================
  // HELPERS
  // ==========================================

  function getScoreFromLevel(level) {
    const normalized =
      String(level || "").toLowerCase();

    if (normalized === "expert") {
      return 100;
    }

    if (normalized === "advanced") {
      return 75;
    }

    if (normalized === "intermediate") {
      return 50;
    }

    return 25;
  }

  function getInitials(name) {
    if (!name) {
      return "S";
    }

    const parts =
      name.trim().split(" ");

    if (parts.length === 1) {
      return parts[0]
        .slice(0, 2)
        .toUpperCase();
    }

    return `${parts[0][0]}${
      parts[parts.length - 1][0]
    }`.toUpperCase();
  }

  function getSkillScore(skill) {
    if (
      typeof skill?.score === "number"
    ) {
      return skill.score;
    }

    return getScoreFromLevel(
      skill?.level
    );
  }

  function getSkillCategory(skill) {
    const name = String(
      skill?.name || ""
    ).toLowerCase();

    if (
      name.includes("react") ||
      name.includes("javascript") ||
      name.includes("html") ||
      name.includes("css") ||
      name.includes("node") ||
      name.includes("sql") ||
      name.includes("git")
    ) {
      return "Development";
    }

    if (
      name.includes("c++") ||
      name.includes("java") ||
      name.includes("python") ||
      name.includes("programming")
    ) {
      return "Programming";
    }

    return "Technical Skill";
  }

  // ==========================================
  // SAVE PROFILE DATA
  // ==========================================

  const saveProfileData = async (
    updates,
    successText
  ) => {
    try {
      setSaving(true);
      setError("");
      setSuccessMessage("");

      const token =
        localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "You are not logged in."
        );
      }

      const response = await fetch(
        `${API_BASE}/users/me`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify(updates),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to update portfolio."
        );
      }

      const updatedUser =
        data.user || data;

      setProfile({
  ...updatedUser,
  _id:
    updatedUser._id ||
    updatedUser.id,
});

      if (
        updatedUser.portfolioVisibility
      ) {
        setPortfolioVisibility(
          updatedUser.portfolioVisibility
        );
      }

      if (
        updatedUser.professionalLinks
      ) {
        setLinksForm({
          github:
            updatedUser
              .professionalLinks
              .github || "",

          linkedin:
            updatedUser
              .professionalLinks
              .linkedin || "",

          portfolio:
            updatedUser
              .professionalLinks
              .portfolio || "",
        });
      }

      setSuccessMessage(
        successText ||
          "Portfolio updated successfully."
      );

      return true;
    } catch (err) {
      console.error(
        "Portfolio save error:",
        err
      );

      setError(
        err.message ||
          "Failed to save changes."
      );

      return false;
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // ACHIEVEMENT FUNCTIONS
  // ==========================================

  const openAddAchievement = () => {
    setEditingAchievementIndex(
      null
    );

    setAchievementForm({
      title: "",
      description: "",
      date: "",
    });

    setShowAchievementModal(true);
    setError("");
    setSuccessMessage("");
  };

  const openEditAchievement = (
    index
  ) => {
    const achievement =
      achievements[index];

    setEditingAchievementIndex(
      index
    );

    setAchievementForm({
      title:
        achievement?.title || "",

      description:
        achievement?.description ||
        "",

      date:
        achievement?.date || "",
    });

    setShowAchievementModal(true);
    setError("");
    setSuccessMessage("");
  };

  const closeAchievementModal = () => {
    if (saving) {
      return;
    }

    setShowAchievementModal(false);

    setEditingAchievementIndex(
      null
    );

    setAchievementForm({
      title: "",
      description: "",
      date: "",
    });
  };

  const handleAchievementChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setAchievementForm(
      (current) => ({
        ...current,
        [name]: value,
      })
    );
  };

  const handleSaveAchievement = async (
    event
  ) => {
    event.preventDefault();

    if (
      !achievementForm.title.trim()
    ) {
      setError(
        "Achievement title is required."
      );

      return;
    }

    const newAchievement = {
      title:
        achievementForm.title.trim(),

      description:
        achievementForm.description.trim(),

      date:
        achievementForm.date.trim(),
    };

    const updatedAchievements =
      [...achievements];

    if (
      editingAchievementIndex ===
      null
    ) {
      updatedAchievements.push(
        newAchievement
      );
    } else {
      updatedAchievements[
        editingAchievementIndex
      ] = newAchievement;
    }

    const saved =
      await saveProfileData(
        {
          achievements:
            updatedAchievements,
        },
        "Achievement saved successfully."
      );

    if (saved) {
      closeAchievementModal();
    }
  };

  const handleDeleteAchievement =
    async (index) => {
      const achievement =
        achievements[index];

      const confirmed =
        window.confirm(
          `Delete "${
            achievement?.title ||
            "this achievement"
          }"?`
        );

      if (!confirmed) {
        return;
      }

      const updatedAchievements =
        achievements.filter(
          (_, achievementIndex) =>
            achievementIndex !== index
        );

      await saveProfileData(
        {
          achievements:
            updatedAchievements,
        },
        "Achievement deleted successfully."
      );
    };

  // ==========================================
  // PROFESSIONAL LINKS
  // ==========================================

  const openLinksModal = () => {
    setLinksForm({
      github:
        profile?.professionalLinks
          ?.github || "",

      linkedin:
        profile?.professionalLinks
          ?.linkedin || "",

      portfolio:
        profile?.professionalLinks
          ?.portfolio || "",
    });

    setShowLinksModal(true);
    setError("");
    setSuccessMessage("");
  };

  const closeLinksModal = () => {
    if (saving) {
      return;
    }

    setShowLinksModal(false);
  };

  const handleLinksChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setLinksForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSaveLinks = async (
    event
  ) => {
    event.preventDefault();

    const saved =
      await saveProfileData(
        {
          professionalLinks: {
            github:
              linksForm.github.trim(),

            linkedin:
              linksForm.linkedin.trim(),

            portfolio:
              linksForm.portfolio.trim(),
          },
        },
        "Professional links updated successfully."
      );

    if (saved) {
      closeLinksModal();
    }
  };

  // ==========================================
  // VISIBILITY
  // ==========================================

  const handleVisibilityChange =
    async (event) => {
      const newVisibility =
        event.target.checked
          ? "Public"
          : "Private";

      const saved =
        await saveProfileData(
          {
            portfolioVisibility:
              newVisibility,
          },
          `Portfolio set to ${newVisibility.toLowerCase()}.`
        );

      if (saved) {
        setPortfolioVisibility(
          newVisibility
        );
      }
    };

  // ==========================================
  // SHARE PUBLIC PORTFOLIO
  // ==========================================

   const handleSharePortfolio = async () => {
  const portfolioId =
    profile?._id || profile?.id;

  if (!portfolioId) {
    setError(
      "Your portfolio ID is unavailable."
    );

    return;
  }

  if (
    portfolioVisibility !== "Public"
  ) {
    setError(
      "Set your portfolio to Public before sharing it."
    );

    return;
  }

  const publicUrl =
    `${window.location.origin}/portfolio/${portfolioId}`;

  try {
    await navigator.clipboard.writeText(
      publicUrl
    );

    setSuccessMessage(
      "Public portfolio link copied to clipboard."
    );
  } catch (err) {
    console.error(
      "Clipboard error:",
      err
    );

    window.prompt(
      "Copy your portfolio link:",
      publicUrl
    );
  }
};


  // ==========================================
  // OPEN EXTERNAL LINK
  // ==========================================

  const openExternalLink = (url) => {
    if (!url) {
      return;
    }

    let finalUrl =
      url.trim();

    if (
      !finalUrl.startsWith(
        "http://"
      ) &&
      !finalUrl.startsWith(
        "https://"
      )
    ) {
      finalUrl =
        `https://${finalUrl}`;
    }

    window.open(
      finalUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-section-heading">
              <div>
                <p className="student-label">
                  DIGITAL PORTFOLIO
                </p>

                <h2>
                  Loading your portfolio...
                </h2>

                <p>
                  SkillBridge is collecting
                  your profile data.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // ==========================================
  // ERROR PAGE
  // ==========================================

  if (error && !profile) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-profile-recommendation">
              <div>
                <p className="student-label">
                  PORTFOLIO ERROR
                </p>

                <h2>
                  Unable to load portfolio
                </h2>

                <p>
                  {error}
                </p>
              </div>

              <button
                onClick={() =>
                  window.location.reload()
                }
              >
                Retry →
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      <StudentSidebar />

      <main className="student-main">

        {/* ========================================
            HEADER
        ======================================== */}

        <header className="student-header">
          <div>
            <p className="student-eyebrow">
              DIGITAL PORTFOLIO
            </p>

            <h1>
              Showcase your{" "}
              <span>journey.</span>
            </h1>

            <p className="student-header-description">
              Build a professional portfolio
              from your actual SkillBridge
              profile, skills, projects,
              certifications and achievements.
            </p>
          </div>

          <button
            className="student-primary-button"
            onClick={
              handleSharePortfolio
            }
          >
            Share Portfolio ↗
          </button>
        </header>

        {/* ========================================
            MESSAGES
        ======================================== */}

        {error && (
          <section className="student-section">
            <div className="student-recommendation-banner">
              <div>
                <p className="student-label">
                  ERROR
                </p>

                <p>
                  {error}
                </p>
              </div>

              <button
                onClick={() =>
                  setError("")
                }
              >
                Dismiss
              </button>
            </div>
          </section>
        )}

        {successMessage && (
          <section className="student-section">
            <div className="student-recommendation-banner">
              <div>
                <p className="student-label">
                  UPDATED
                </p>

                <p>
                  {successMessage}
                </p>
              </div>

              <button
                onClick={() =>
                  setSuccessMessage("")
                }
              >
                Close
              </button>
            </div>
          </section>
        )}

        {/* ========================================
            OVERVIEW
        ======================================== */}

        <section
          className="student-section"
          id="portfolio-top"
        >
          <div className="student-portfolio-hero">

            <div className="student-large-avatar">
              {getInitials(
                profile?.name
              )}
            </div>

            <div className="student-portfolio-intro">

              <p className="student-label">
                STUDENT PROFILE
              </p>

              <h2>
                {profile?.name ||
                  "Student"}
              </h2>

              <p>
                {profile?.department ||
                  "Department not added"}
              </p>

              <span>
                {profile?.institution ||
                  "Institution not added"}
              </span>

              <div className="student-tags">
                {skills.length >
                0 ? (
                  skills
                    .slice(0, 6)
                    .map(
                      (skill) => (
                        <span
                          key={
                            skill.name
                          }
                        >
                          {skill.name}
                        </span>
                      )
                    )
                ) : (
                  <span>
                    No skills added
                  </span>
                )}
              </div>
            </div>

            <div className="student-portfolio-completion">

              <strong>
                {portfolioCompletion}%
              </strong>

              <span>
                Portfolio Complete
              </span>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{
                    width: `${portfolioCompletion}%`,
                  }}
                ></div>
              </div>

              <small>
                Completion is based
                on saved profile data
              </small>

            </div>
          </div>
        </section>

        {/* ========================================
            STATS
        ======================================== */}

        <section className="student-section">
          <div className="student-stats">

            <div className="student-stat-card">
              <span>
                PROJECTS
              </span>

              <strong>
                {String(
                  projects.length
                ).padStart(
                  2,
                  "0"
                )}
              </strong>

              <small>
                Projects in profile
              </small>
            </div>

            <div className="student-stat-card">
              <span>
                SKILLS
              </span>

              <strong>
                {String(
                  skills.length
                ).padStart(
                  2,
                  "0"
                )}
              </strong>

              <small>
                Skills added
              </small>
            </div>

            <div className="student-stat-card">
              <span>
                CERTIFICATIONS
              </span>

              <strong>
                {String(
                  certifications.length
                ).padStart(
                  2,
                  "0"
                )}
              </strong>

              <small>
                Credentials added
              </small>
            </div>

            <div className="student-stat-card">
              <span>
                ACHIEVEMENTS
              </span>

              <strong>
                {String(
                  achievements.length
                ).padStart(
                  2,
                  "0"
                )}
              </strong>

              <small>
                Portfolio highlights
              </small>
            </div>

          </div>
        </section>

        {/* ========================================
            ABOUT
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ABOUT ME
              </p>

              <h2>
                Professional introduction
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/profile"
                )
              }
            >
              Edit →
            </button>

          </div>

          <div className="student-portfolio-about">
            <p>
              {profile?.bio ||
                "No professional introduction has been added yet."}
            </p>
          </div>
        </section>

        {/* ========================================
            PROJECTS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                FEATURED WORK
              </p>

              <h2>
                Projects
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/profile"
                )
              }
            >
              Manage Profile →
            </button>

          </div>

          {projects.length >
          0 ? (
            <div className="student-portfolio-project-grid">

              {projects.map(
                (
                  project,
                  index
                ) => (
                  <div
                    className="student-portfolio-project-card"
                    key={`${project.title}-${index}`}
                  >
                    <div className="student-portfolio-project-top">

                      <div className="student-card-icon">
                        ◈
                      </div>

                      <span>
                        PROJECT
                      </span>

                    </div>

                    <h3>
                      {project.title ||
                        "Untitled Project"}
                    </h3>

                    <p>
                      {project.description ||
                        "No description added."}
                    </p>

                    <div className="student-tags">

                      {(
                        project.technologies ||
                        []
                      ).map(
                        (
                          technology
                        ) => (
                          <span
                            key={
                              technology
                            }
                          >
                            {
                              technology
                            }
                          </span>
                        )
                      )}

                    </div>

                    {project.link && (
                      <button
                        onClick={() =>
                          openExternalLink(
                            project.link
                          )
                        }
                      >
                        View Project →
                      </button>
                    )}

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No projects have been
                added yet.
              </p>

              <button
                className="student-action"
                onClick={() =>
                  navigate(
                    "/student/profile"
                  )
                }
              >
                Add Project →
              </button>
            </div>
          )}
        </section>

        {/* ========================================
            TECHNICAL SKILLS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL PROFILE
              </p>

              <h2>
                Technical proficiency
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/skills"
                )
              }
            >
              View Skills →
            </button>

          </div>

          {portfolioSkills.length >
          0 ? (
            <div className="student-portfolio-skills">

              {portfolioSkills.map(
                (
                  skill,
                  index
                ) => {
                  const score =
                    Math.max(
                      0,
                      Math.min(
                        100,
                        getSkillScore(
                          skill
                        )
                      )
                    );

                  return (
                    <div
                      className="student-portfolio-skill"
                      key={`${skill.name}-${index}`}
                    >

                      <div>
                        <strong>
                          {skill.name}
                        </strong>

                        <span>
                          {
                            getSkillCategory(
                              skill
                            )
                          }

                          {assessmentTechnicalSkills.length >
                            0
                            ? " • Assessed"
                            : ""}
                        </span>
                      </div>

                      <div className="student-skill-bar">
                        <div
                          style={{
                            width: `${score}%`,
                          }}
                        ></div>
                      </div>

                      <strong>
                        {score}%
                      </strong>

                    </div>
                  );
                }
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No technical skills
                have been added yet.
              </p>
            </div>
          )}
        </section>

        {/* ========================================
            PROFESSIONAL SKILLS
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL SKILLS
              </p>

              <h2>
                Communication &
                collaboration
              </h2>
            </div>

          </div>

          {assessmentProfessionalSkills.length >
          0 ? (
            <div className="student-portfolio-skills">

              {assessmentProfessionalSkills.map(
                (
                  skill,
                  index
                ) => {
                  const score =
                    Math.max(
                      0,
                      Math.min(
                        100,
                        getSkillScore(
                          skill
                        )
                      )
                    );

                  return (
                    <div
                      className="student-portfolio-skill"
                      key={`${skill.name}-${index}`}
                    >

                      <div>
                        <strong>
                          {skill.name}
                        </strong>

                        <span>
                          Professional
                          Skill •
                          Assessed
                        </span>
                      </div>

                      <div className="student-skill-bar">
                        <div
                          style={{
                            width: `${score}%`,
                          }}
                        ></div>
                      </div>

                      <strong>
                        {score}%
                      </strong>

                    </div>
                  );
                }
              )}

            </div>
          ) : softSkills.length >
            0 ? (
            <div className="student-portfolio-skills">

              {softSkills.map(
                (
                  skill,
                  index
                ) => {
                  const score =
                    getSkillScore(
                      skill
                    );

                  return (
                    <div
                      className="student-portfolio-skill"
                      key={`${skill.name}-${index}`}
                    >

                      <div>
                        <strong>
                          {skill.name}
                        </strong>

                        <span>
                          Professional
                          Skill
                        </span>
                      </div>

                      <div className="student-skill-bar">
                        <div
                          style={{
                            width: `${score}%`,
                          }}
                        ></div>
                      </div>

                      <strong>
                        {score}%
                      </strong>

                    </div>
                  );
                }
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No professional
                skills have been
                added yet.
              </p>
            </div>
          )}

        </section>

        {/* ========================================
            CERTIFICATIONS
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CREDENTIALS
              </p>

              <h2>
                Certifications
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/profile"
                )
              }
            >
              Manage Profile →
            </button>

          </div>

          {certifications.length >
          0 ? (
            <div className="student-portfolio-certifications">

              {certifications.map(
                (
                  certificate,
                  index
                ) => (
                  <div
                    className="student-portfolio-certification"
                    key={`${certificate.name}-${index}`}
                  >

                    <div className="student-certification-icon">
                      ✓
                    </div>

                    <div>
                      <h3>
                        {
                          certificate.name
                        }
                      </h3>

                      <p>
                        {
                          certificate.issuer
                        }
                      </p>

                      <small>
                        {certificate.year
                          ? `Issued ${certificate.year}`
                          : "Year not added"}
                      </small>
                    </div>

                    <span>
                      ADDED
                    </span>

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No certifications
                have been added yet.
              </p>
            </div>
          )}

        </section>

        {/* ========================================
            ACHIEVEMENTS
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                ACHIEVEMENTS
              </p>

              <h2>
                Highlights
              </h2>
            </div>

            <button
              className="student-action"
              onClick={
                openAddAchievement
              }
            >
              Add Achievement +
            </button>

          </div>

          {achievements.length >
          0 ? (
            <div className="student-achievement-grid">

              {achievements.map(
                (
                  achievement,
                  index
                ) => (
                  <div
                    className="student-achievement-card"
                    key={`${achievement.title}-${index}`}
                  >

                    <span>
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3>
                      {
                        achievement.title
                      }
                    </h3>

                    <p>
                      {
                        achievement.description
                      }
                    </p>

                    {achievement.date && (
                      <small>
                        {
                          achievement.date
                        }
                      </small>
                    )}

                    <div
                      style={{
                        display:
                          "flex",
                        gap: "10px",
                        marginTop:
                          "14px",
                      }}
                    >

                      <button
                        className="student-action"
                        onClick={() =>
                          openEditAchievement(
                            index
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="student-action"
                        onClick={() =>
                          handleDeleteAchievement(
                            index
                          )
                        }
                        disabled={saving}
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">

              <p>
                No achievements have
                been added yet.
              </p>

              <button
                className="student-action"
                onClick={
                  openAddAchievement
                }
              >
                Add Your First Achievement →
              </button>

            </div>
          )}

        </section>

        {/* ========================================
            EXPERIENCE
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                EXPERIENCE
              </p>

              <h2>
                Selected opportunities
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/applications"
                )
              }
            >
              View Applications →
            </button>

          </div>

          {selectedApplications.length >
          0 ? (
            <div className="student-portfolio-project-grid">

              {selectedApplications.map(
                (
                  application,
                  index
                ) => {
                  const opportunity =
                    application.opportunity ||
                    {};

                  return (
                    <div
                      className="student-portfolio-project-card"
                      key={
                        application._id ||
                        `${opportunity.title}-${index}`
                      }
                    >

                      <div className="student-portfolio-project-top">

                        <div className="student-card-icon">
                          ◆
                        </div>

                        <span>
                          SELECTED
                        </span>

                      </div>

                      <h3>
                        {
                          opportunity.title
                        }
                      </h3>

                      <p>
                        {
                          opportunity.organization
                        }
                      </p>

                      <div className="student-tags">

                        {opportunity.type && (
                          <span>
                            {
                              opportunity.type
                            }
                          </span>
                        )}

                        {opportunity.mode && (
                          <span>
                            {
                              opportunity.mode
                            }
                          </span>
                        )}

                      </div>

                    </div>
                  );
                }
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">

              <p>
                No selected internship
                or placement opportunity
                is currently recorded.
              </p>

            </div>
          )}

        </section>

        {/* ========================================
            INTERESTS
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                INTERESTS
              </p>

              <h2>
                Areas of interest
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/profile"
                )
              }
            >
              Edit →
            </button>

          </div>

          <div className="student-tags">

            {interests.length >
            0 ? (
              interests.map(
                (
                  interest,
                  index
                ) => (
                  <span
                    key={`${interest}-${index}`}
                  >
                    {
                      interest
                    }
                  </span>
                )
              )
            ) : (
              <span>
                No interests added yet
              </span>
            )}

          </div>

        </section>

        {/* ========================================
            PROFESSIONAL LINKS
        ======================================== */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CONNECT
              </p>

              <h2>
                Professional presence
              </h2>
            </div>

            <button
              className="student-action"
              onClick={
                openLinksModal
              }
            >
              Edit Links →
            </button>

          </div>

          <div className="student-links-grid">

            <div className="student-link-card">

              <span>
                GitHub
              </span>

              <strong>
                {profile?.professionalLinks
                  ?.github ||
                  "Not added"}
              </strong>

              {profile?.professionalLinks
                ?.github && (
                <button
                  onClick={() =>
                    openExternalLink(
                      profile
                        .professionalLinks
                        .github
                    )
                  }
                >
                  Open →
                </button>
              )}

            </div>

            <div className="student-link-card">

              <span>
                LinkedIn
              </span>

              <strong>
                {profile?.professionalLinks
                  ?.linkedin ||
                  "Not added"}
              </strong>

              {profile?.professionalLinks
                ?.linkedin && (
                <button
                  onClick={() =>
                    openExternalLink(
                      profile
                        .professionalLinks
                        .linkedin
                    )
                  }
                >
                  Open →
                </button>
              )}

            </div>

            <div className="student-link-card">

              <span>
                Portfolio Website
              </span>

              <strong>
                {profile?.professionalLinks
                  ?.portfolio ||
                  "Not added"}
              </strong>

              {profile?.professionalLinks
                ?.portfolio && (
                <button
                  onClick={() =>
                    openExternalLink(
                      profile
                        .professionalLinks
                        .portfolio
                    )
                  }
                >
                  Open →
                </button>
              )}

            </div>

          </div>

        </section>

        {/* ========================================
            VISIBILITY + SHARING
        ======================================== */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                PORTFOLIO VISIBILITY
              </p>

              <h2>
                {portfolioVisibility ===
                "Public"
                  ? "Your portfolio is public"
                  : "Your portfolio is private"}
              </h2>

              <p>
                {portfolioVisibility ===
                "Public"
                  ? "Your SkillBridge portfolio can be opened using its public link."
                  : "Set your portfolio to Public when you are ready to share it with recruiters, mentors or collaborators."}
              </p>

            </div>

            <div
              style={{
                display:
                  "flex",
                alignItems:
                  "center",
                gap: "18px",
                flexWrap:
                  "wrap",
              }}
            >

              <label
                style={{
                  display:
                    "flex",
                  alignItems:
                    "center",
                  gap: "10px",
                  cursor:
                    "pointer",
                }}
              >

                <input
                  type="checkbox"
                  checked={
                    portfolioVisibility ===
                    "Public"
                  }
                  onChange={
                    handleVisibilityChange
                  }
                  disabled={
                    saving
                  }
                />

                <span>
                  {portfolioVisibility ===
                  "Public"
                    ? "Public"
                    : "Private"}
                </span>

              </label>

              <button
                onClick={
                  handleSharePortfolio
                }
                disabled={
                  portfolioVisibility !==
                    "Public" ||
                  saving
                }
              >
                Copy Public Link ↗
              </button>

            </div>

          </div>

        </section>

        {/* ========================================
            FINAL CTA
        ======================================== */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>

              <p className="student-label">
                KEEP IT UPDATED
              </p>

              <h2>
                Make your skills visible
                to industry
              </h2>

              <p>
                Keep your profile, skills,
                projects, certifications
                and achievements updated.
              </p>

            </div>

            <button
              onClick={() =>
                navigate(
                  "/student/profile"
                )
              }
            >
              Update Profile ↗
            </button>

          </div>

        </section>

      </main>

      {/* ==========================================
          ACHIEVEMENT MODAL
      ========================================== */}

      {showAchievementModal && (
        <div
          style={modalOverlayStyle}
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeAchievementModal();
            }
          }}
        >
          <div
            style={
              modalCardStyle
            }
          >

            <div
              style={
                modalHeaderStyle
              }
            >
              <div>

                <p className="student-label">
                  PORTFOLIO
                </p>

                <h2>
                  {editingAchievementIndex ===
                  null
                    ? "Add achievement"
                    : "Edit achievement"}
                </h2>

              </div>

              <button
                style={
                  modalCloseButtonStyle
                }
                onClick={
                  closeAchievementModal
                }
                disabled={
                  saving
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={
                handleSaveAchievement
              }
            >

              <div
                style={
                  modalFieldGroupStyle
                }
              >
                <label
                  style={
                    modalLabelStyle
                  }
                >
                  Title
                </label>

                <input
                  name="title"
                  value={
                    achievementForm.title
                  }
                  onChange={
                    handleAchievementChange
                  }
                  placeholder="e.g. SIH Participant"
                  style={
                    modalInputStyle
                  }
                />
              </div>

              <div
                style={
                  modalFieldGroupStyle
                }
              >
                <label
                  style={
                    modalLabelStyle
                  }
                >
                  Description
                </label>

                <textarea
                  name="description"
                  value={
                    achievementForm.description
                  }
                  onChange={
                    handleAchievementChange
                  }
                  placeholder="Describe your achievement..."
                  rows="4"
                  style={
                    modalTextareaStyle
                  }
                />
              </div>

              <div
                style={
                  modalFieldGroupStyle
                }
              >
                <label
                  style={
                    modalLabelStyle
                  }
                >
                  Date
                </label>

                <input
                  name="date"
                  value={
                    achievementForm.date
                  }
                  onChange={
                    handleAchievementChange
                  }
                  placeholder="e.g. September 2026"
                  style={
                    modalInputStyle
                  }
                />
              </div>

              <div
                style={
                  modalActionsStyle
                }
              >
                <button
                  type="button"
                  onClick={
                    closeAchievementModal
                  }
                  disabled={
                    saving
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    saving
                  }
                >
                  {saving
                    ? "Saving..."
                    : "Save Achievement"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==========================================
          LINKS MODAL
      ========================================== */}

      {showLinksModal && (
        <div
          style={modalOverlayStyle}
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeLinksModal();
            }
          }}
        >
          <div
            style={
              modalCardStyle
            }>

            <div
              style={
                modalHeaderStyle
              }>

              <div>

                <p className="student-label">
                  CONNECT
                </p>

                <h2>
                  Professional links
                </h2>

              </div>

              <button
                style={
                  modalCloseButtonStyle
                }
                onClick={
                  closeLinksModal
                }
                disabled={
                  saving
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={
                handleSaveLinks
              }>

              <div
                style={
                  modalFieldGroupStyle
                }>
                <label
                  style={
                    modalLabelStyle
                  }>
                  GitHub
                </label>

                <input
                  name="github"
                  value={
                    linksForm.github
                  }
                  onChange={
                    handleLinksChange
                  }
                  placeholder="https://github.com/username"
                  style={
                    modalInputStyle
                  }
                />
              </div>

              <div
                style={
                  modalFieldGroupStyle
                }>
                <label
                  style={
                    modalLabelStyle
                  }>
                  LinkedIn
                </label>

                <input
                  name="linkedin"
                  value={
                    linksForm.linkedin
                  }
                  onChange={
                    handleLinksChange
                  }
                  placeholder="https://linkedin.com/in/username"
                  style={
                    modalInputStyle
                  }
                />
              </div>

              <div
                style={
                  modalFieldGroupStyle
                }>
                <label
                  style={
                    modalLabelStyle
                  }>
                  Portfolio Website
                </label>

                <input
                  name="portfolio"
                  value={
                    linksForm.portfolio
                  }
                  onChange={
                    handleLinksChange
                  }
                  placeholder="https://yourportfolio.com"
                  style={
                    modalInputStyle
                  }
                />
              </div>

              <div
                style={
                  modalActionsStyle
                }>

                <button
                  type="button"
                  onClick={
                    closeLinksModal
                  }
                  disabled={
                    saving
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    saving
                  }
                >
                  {saving
                    ? "Saving..."
                    : "Save Links"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// MODAL STYLES
// ==========================================

const modalOverlayStyle = {
  position: "fixed",
  inset: 0,
  background:
    "rgba(20, 6, 10, 0.72)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "24px",
  zIndex: 1000,
};

const modalCardStyle = {
  width: "100%",
  maxWidth: "620px",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "#241217",
  border:
    "1px solid rgba(255, 190, 160, 0.18)",
  borderRadius: "18px",
  padding: "28px",
  boxShadow:
    "0 24px 80px rgba(0, 0, 0, 0.45)",
};

const modalHeaderStyle = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent:
    "space-between",
  gap: "20px",
  marginBottom: "24px",
};

const modalCloseButtonStyle = {
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  border:
    "1px solid rgba(255,255,255,0.12)",
  background: "transparent",
  color: "#fff",
  fontSize: "24px",
  cursor: "pointer",
};

const modalFieldGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  marginBottom: "18px",
};

const modalLabelStyle = {
  fontSize: "12px",
  fontWeight: "700",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};

const modalInputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  borderRadius: "10px",
  border:
    "1px solid rgba(255,255,255,0.12)",
  background: "#171014",
  color: "#fff",
  outline: "none",
  fontSize: "14px",
};

const modalTextareaStyle = {
  ...modalInputStyle,
  resize: "vertical",
  minHeight: "110px",
};

const modalActionsStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "24px",
};

export default DigitalPortfolio;