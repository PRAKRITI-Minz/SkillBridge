import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = "http://localhost:5000/api";

function PublicPortfolio() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [portfolio, setPortfolio] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchPortfolio =
      async () => {
        try {
          setLoading(true);
          setError("");

          const response =
            await fetch(
              `${API_BASE}/public-portfolios/${userId}`
            );

          const data =
            await response.json();

          if (!response.ok) {
            throw new Error(
              data.message ||
                "Portfolio unavailable."
            );
          }

          setPortfolio(
            data.portfolio
          );
        } catch (err) {
          console.error(
            "Public portfolio error:",
            err
          );

          setError(
            err.message ||
              "Portfolio unavailable."
          );
        } finally {
          setLoading(false);
        }
      };

    fetchPortfolio();
  }, [userId]);

  const getInitials = (name) => {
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
  };

  const openExternalLink = (
    url
  ) => {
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
      <div
        style={
          publicPageStyle
        }
      >
        <div
          style={
            publicContainerStyle
          }
        >
          <p
            style={
              publicEyebrowStyle
            }
          >
            SKILLBRIDGE
          </p>

          <h1>
            Loading portfolio...
          </h1>

          <p>
            Please wait while we
            load the student's
            public profile.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div
        style={
          publicPageStyle
        }
      >
        <div
          style={
            publicContainerStyle
          }
        >
          <p
            style={
              publicEyebrowStyle
            }
          >
            SKILLBRIDGE PORTFOLIO
          </p>

          <h1>
            Portfolio unavailable
          </h1>

          <p>
            {error}
          </p>

          <button
            style={
              publicButtonStyle
            }
            onClick={() =>
              navigate("/")
            }
          >
            Go to SkillBridge
          </button>
        </div>
      </div>
    );
  }

  const skills =
    portfolio?.skills || [];

  const softSkills =
    portfolio?.softSkills || [];

  const projects =
    portfolio?.projects || [];

  const certifications =
    portfolio?.certifications ||
    [];

  const achievements =
    portfolio?.achievements ||
    [];

  const interests =
    portfolio?.interests || [];

  const professionalLinks =
    portfolio?.professionalLinks ||
    {};

  return (
    <div
      style={
        publicPageStyle
      }
    >
      {/* ========================================
          NAVBAR
      ======================================== */}

      <header
        style={
          publicNavbarStyle
        }
      >
        <div
          style={
            publicLogoStyle
          }
        >
          <span
            style={
              publicLogoMarkStyle
            }
          >
            ◆
          </span>

          SkillBridge
        </div>

        <button
          style={
            publicNavbarButtonStyle
          }
          onClick={() =>
            navigate("/")
          }
        >
          SkillBridge ↗
        </button>
      </header>

      <main
        style={
          publicContainerStyle
        }
      >
        {/* ========================================
            HERO
        ======================================== */}

        <section
          style={
            publicHeroStyle
          }
        >
          <div
            style={
              publicAvatarStyle
            }
          >
            {getInitials(
              portfolio.name
            )}
          </div>

          <div>
            <p
              style={
                publicEyebrowStyle
              }
            >
              DIGITAL PORTFOLIO
            </p>

            <h1
              style={
                publicTitleStyle
              }
            >
              {portfolio.name}
            </h1>

            <p
              style={
                publicSubtitleStyle
              }
            >
              {portfolio.department ||
                "Student"}
            </p>

            <p>
              {portfolio.institution ||
                ""}
            </p>

            {portfolio.bio && (
              <p
                style={
                  publicBioStyle
                }
              >
                {portfolio.bio}
              </p>
            )}

            <div
              style={
                publicTagsStyle
              }
            >
              {skills
                .slice(0, 6)
                .map(
                  (skill) => (
                    <span
                      key={
                        skill.name
                      }
                      style={
                        publicTagStyle
                      }
                    >
                      {
                        skill.name
                      }
                    </span>
                  )
                )}
            </div>
          </div>
        </section>

        {/* ========================================
            SKILLS
        ======================================== */}

        {skills.length >
          0 && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              SKILLS
            </p>

            <h2>
              Technical
              proficiency
            </h2>

            <div
              style={
                publicSkillGridStyle
              }
            >
              {skills.map(
                (skill) => (
                  <div
                    key={
                      skill.name
                    }
                    style={
                      publicCardStyle
                    }
                  >
                    <div
                      style={
                        publicSkillHeaderStyle
                      }
                    >
                      <strong>
                        {
                          skill.name
                        }
                      </strong>

                      <span>
                        {
                          skill.level ||
                          "Beginner"
                        }
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            {softSkills.length >
              0 && (
              <>
                <h3
                  style={{
                    marginTop:
                      "28px",
                  }}
                >
                  Professional
                  skills
                </h3>

                <div
                  style={
                    publicTagsStyle
                  }
                >
                  {softSkills.map(
                    (skill) => (
                      <span
                        key={
                          skill.name
                        }
                        style={
                          publicTagStyle
                        }
                      >
                        {
                          skill.name
                        }
                      </span>
                    )
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {/* ========================================
            PROJECTS
        ======================================== */}

        {projects.length >
          0 && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              FEATURED WORK
            </p>

            <h2>
              Projects
            </h2>

            <div
              style={
                publicProjectGridStyle
              }
            >
              {projects.map(
                (
                  project,
                  index
                ) => (
                  <article
                    key={`${project.title}-${index}`}
                    style={
                      publicCardStyle
                    }
                  >
                    <p
                      style={
                        publicSmallLabelStyle
                      }
                    >
                      PROJECT
                    </p>

                    <h3>
                      {
                        project.title
                      }
                    </h3>

                    <p>
                      {
                        project.description
                      }
                    </p>

                    <div
                      style={
                        publicTagsStyle
                      }
                    >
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
                            style={
                              publicTagStyle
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
                        style={
                          publicInlineButtonStyle
                        }
                        onClick={() =>
                          openExternalLink(
                            project.link
                          )
                        }
                      >
                        View Project →
                      </button>
                    )}
                  </article>
                )
              )}
            </div>
          </section>
        )}

        {/* ========================================
            CERTIFICATIONS
        ======================================== */}

        {certifications.length >
          0 && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              CREDENTIALS
            </p>

            <h2>
              Certifications
            </h2>

            <div
              style={
                publicListStyle
              }
            >
              {certifications.map(
                (
                  certificate,
                  index
                ) => (
                  <div
                    key={`${certificate.name}-${index}`}
                    style={
                      publicListItemStyle
                    }
                  >
                    <div>
                      <strong>
                        {
                          certificate.name
                        }
                      </strong>

                      <p>
                        {
                          certificate.issuer
                        }
                      </p>
                    </div>

                    <span>
                      {certificate.year ||
                        ""}
                    </span>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* ========================================
            ACHIEVEMENTS
        ======================================== */}

        {achievements.length >
          0 && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              ACHIEVEMENTS
            </p>

            <h2>
              Highlights
            </h2>

            <div
              style={
                publicProjectGridStyle
              }
            >
              {achievements.map(
                (
                  achievement,
                  index
                ) => (
                  <div
                    key={`${achievement.title}-${index}`}
                    style={
                      publicCardStyle
                    }
                  >
                    <p
                      style={
                        publicSmallLabelStyle
                      }
                    >
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </p>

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
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* ========================================
            INTERESTS
        ======================================== */}

        {interests.length >
          0 && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              INTERESTS
            </p>

            <h2>
              Areas of interest
            </h2>

            <div
              style={
                publicTagsStyle
              }
            >
              {interests.map(
                (interest) => (
                  <span
                    key={
                      interest
                    }
                    style={
                      publicTagStyle
                    }
                  >
                    {
                      interest
                    }
                  </span>
                )
              )}
            </div>
          </section>
        )}

        {/* ========================================
            PROFESSIONAL LINKS
        ======================================== */}

        {(professionalLinks.github ||
          professionalLinks.linkedin ||
          professionalLinks.portfolio) && (
          <section
            style={
              publicSectionStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              CONNECT
            </p>

            <h2>
              Professional presence
            </h2>

            <div
              style={
                publicLinksGridStyle
              }
            >
              {professionalLinks.github && (
                <button
                  style={
                    publicLinkButtonStyle
                  }
                  onClick={() =>
                    openExternalLink(
                      professionalLinks.github
                    )
                  }
                >
                  GitHub ↗
                </button>
              )}

              {professionalLinks.linkedin && (
                <button
                  style={
                    publicLinkButtonStyle
                  }
                  onClick={() =>
                    openExternalLink(
                      professionalLinks.linkedin
                    )
                  }
                >
                  LinkedIn ↗
                </button>
              )}

              {professionalLinks.portfolio && (
                <button
                  style={
                    publicLinkButtonStyle
                  }
                  onClick={() =>
                    openExternalLink(
                      professionalLinks.portfolio
                    )
                  }
                >
                  Portfolio Website ↗
                </button>
              )}
            </div>
          </section>
        )}

        {/* ========================================
            ASSESSMENT
        ======================================== */}

        {portfolio.assessmentCompleted && (
          <section
            style={
              publicAssessmentStyle
            }
          >
            <p
              style={
                publicEyebrowStyle
              }
            >
              SKILLBRIDGE ASSESSMENT
            </p>

            <h2>
              Skill assessment completed
            </h2>

            <p>
              This profile contains skills
              assessed through the
              SkillBridge assessment system.
            </p>
          </section>
        )}
      </main>

      {/* ========================================
          FOOTER
      ======================================== */}

      <footer
        style={
          publicFooterStyle
        }
      >
        <strong>
          SkillBridge
        </strong>

        <span>
          Bridging Academia and
          Industry for a Skilled
          Tomorrow.
        </span>
      </footer>
    </div>
  );
}

// ==========================================
// STYLES
// ==========================================

const publicPageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(135deg, #16090d 0%, #241117 55%, #32161e 100%)",
  color: "#fff",
  fontFamily:
    "Inter, system-ui, sans-serif",
};

const publicNavbarStyle = {
  height: "76px",
  padding:
    "0 6vw",
  display: "flex",
  alignItems: "center",
  justifyContent:
    "space-between",
  borderBottom:
    "1px solid rgba(255,255,255,0.08)",
  backdropFilter:
    "blur(14px)",
};

const publicLogoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  fontSize: "19px",
  fontWeight: "800",
};

const publicLogoMarkStyle = {
  color: "#f2b39a",
};

const publicNavbarButtonStyle = {
  background:
    "rgba(255,255,255,0.06)",
  border:
    "1px solid rgba(255,255,255,0.12)",
  color: "#fff",
  padding:
    "10px 16px",
  borderRadius:
    "10px",
  cursor:
    "pointer",
};

const publicContainerStyle = {
  width: "min(1100px, 90vw)",
  margin:
    "0 auto",
  padding:
    "60px 0 80px",
};

const publicHeroStyle = {
  display: "grid",
  gridTemplateColumns:
    "130px 1fr",
  gap: "34px",
  alignItems: "center",
  padding:
    "40px",
  border:
    "1px solid rgba(255,255,255,0.1)",
  borderRadius:
    "24px",
  background:
    "rgba(255,255,255,0.035)",
};

const publicAvatarStyle = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent:
    "center",
  fontSize: "34px",
  fontWeight: "800",
  background:
    "linear-gradient(135deg, #732f43, #c17267)",
  border:
    "1px solid rgba(255,190,160,0.3)",
};

const publicEyebrowStyle = {
  fontSize: "11px",
  letterSpacing:
    "0.16em",
  fontWeight: "800",
  textTransform:
    "uppercase",
  color: "#f2b39a",
};

const publicTitleStyle = {
  margin:
    "6px 0 4px",
  fontSize:
    "clamp(34px, 5vw, 56px)",
  lineHeight:
    "1.05",
};

const publicSubtitleStyle = {
  fontSize:
    "19px",
  opacity: 0.86,
};

const publicBioStyle = {
  maxWidth: "720px",
  lineHeight:
    "1.8",
  opacity: 0.78,
  marginTop:
    "20px",
};

const publicTagsStyle = {
  display: "flex",
  flexWrap:
    "wrap",
  gap: "9px",
  marginTop:
    "18px",
};

const publicTagStyle = {
  display: "inline-flex",
  padding:
    "8px 12px",
  borderRadius:
    "999px",
  background:
    "rgba(242,179,154,0.1)",
  border:
    "1px solid rgba(242,179,154,0.22)",
  color: "#f5c8b4",
  fontSize: "13px",
};

const publicSectionStyle = {
  marginTop:
    "58px",
};

const publicSkillGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(230px,1fr))",
  gap: "14px",
  marginTop:
    "22px",
};

const publicProjectGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(280px,1fr))",
  gap: "16px",
  marginTop:
    "22px",
};

const publicCardStyle = {
  padding:
    "24px",
  borderRadius:
    "18px",
  background:
    "rgba(255,255,255,0.04)",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

const publicSkillHeaderStyle = {
  display:
    "flex",
  justifyContent:
    "space-between",
  gap: "20px",
};

const publicSmallLabelStyle = {
  fontSize: "10px",
  letterSpacing:
    "0.14em",
  fontWeight:
    "800",
  color:
    "#f2b39a",
};

const publicListStyle = {
  marginTop:
    "22px",
  display:
    "flex",
  flexDirection:
    "column",
  gap: "10px",
};

const publicListItemStyle = {
  display:
    "flex",
  alignItems:
    "center",
  justifyContent:
    "space-between",
  gap: "20px",
  padding:
    "18px 20px",
  borderRadius:
    "14px",
  background:
    "rgba(255,255,255,0.04)",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

const publicLinksGridStyle = {
  display: "flex",
  flexWrap:
    "wrap",
  gap: "12px",
  marginTop:
    "22px",
};

const publicLinkButtonStyle = {
  padding:
    "12px 18px",
  borderRadius:
    "12px",
  background:
    "rgba(255,255,255,0.05)",
  border:
    "1px solid rgba(255,255,255,0.12)",
  color: "#fff",
  cursor:
    "pointer",
};

const publicInlineButtonStyle = {
  marginTop:
    "18px",
  padding:
    "10px 14px",
  borderRadius:
    "10px",
  background:
    "rgba(242,179,154,0.1)",
  border:
    "1px solid rgba(242,179,154,0.24)",
  color:
    "#f5c8b4",
  cursor:
    "pointer",
};

const publicAssessmentStyle = {
  marginTop:
    "58px",
  padding:
    "28px",
  borderRadius:
    "18px",
  background:
    "rgba(242,179,154,0.07)",
  border:
    "1px solid rgba(242,179,154,0.16)",
};

const publicButtonStyle = {
  marginTop:
    "20px",
  padding:
    "12px 18px",
  borderRadius:
    "10px",
  border:
    "1px solid rgba(255,255,255,0.12)",
  background:
    "rgba(255,255,255,0.06)",
  color:
    "#fff",
  cursor:
    "pointer",
};

const publicFooterStyle = {
  borderTop:
    "1px solid rgba(255,255,255,0.08)",
  padding:
    "28px 6vw",
  display:
    "flex",
  justifyContent:
    "space-between",
  gap: "20px",
  flexWrap:
    "wrap",
  opacity: 0.75,
};

export default PublicPortfolio;