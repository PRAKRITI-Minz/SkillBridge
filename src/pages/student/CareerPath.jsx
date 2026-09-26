import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const API_BASE = "http://localhost:5000/api";

const CAREER_PATHS = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Build user interfaces and interactive web experiences using modern frontend technologies.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Git",
    ],
    keywords: [
      "frontend",
      "front end",
      "react",
      "javascript",
      "ui",
      "web",
    ],
  },

  {
    id: "backend",
    title: "Backend Development",
    description:
      "Build APIs, services, databases and server-side systems that power modern applications.",
    skills: [
      "Node.js",
      "Express",
      "JavaScript",
      "SQL",
      "MongoDB",
      "Git",
    ],
    keywords: [
      "backend",
      "back end",
      "node",
      "api",
      "database",
      "server",
    ],
  },

  {
    id: "fullstack",
    title: "Full Stack Development",
    description:
      "Combine frontend and backend development to build complete end-to-end applications.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "SQL",
      "Git",
    ],
    keywords: [
      "full stack",
      "fullstack",
      "web development",
      "react",
      "node",
      "javascript",
    ],
  },

  {
    id: "software",
    title: "Software Development",
    description:
      "Develop software applications using programming fundamentals, data structures and engineering practices.",
    skills: [
      "C++",
      "Java",
      "Python",
      "DSA",
      "Git",
    ],
    keywords: [
      "software",
      "development",
      "programming",
      "dsa",
      "developer",
    ],
  },

  {
    id: "data",
    title: "Data & Analytics",
    description:
      "Work with data, databases and analytical workflows to derive useful insights.",
    skills: [
      "Python",
      "SQL",
      "Statistics",
      "Excel",
      "Data Analysis",
    ],
    keywords: [
      "data",
      "analytics",
      "sql",
      "python",
      "statistics",
    ],
  },
];

function CareerPath() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [recommendations, setRecommendations] = useState(
    []
  );
  const [learningPrograms, setLearningPrograms] = useState(
    []
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCareerData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error(
            "You are not logged in."
          );
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [
          profileResponse,
          assessmentResponse,
          recommendationResponse,
          learningResponse,
        ] = await Promise.all([
          fetch(`${API_BASE}/users/me`, {
            headers,
          }),

          fetch(`${API_BASE}/assessments/result`, {
            headers,
          }),

          fetch(
            `${API_BASE}/recommendations/student`,
            {
              headers,
            }
          ),

          fetch(
            `${API_BASE}/learning-programs`,
            {
              headers,
            }
          ),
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

        let recommendationData = [];

        if (recommendationResponse.ok) {
          const data =
            await recommendationResponse.json();

          recommendationData =
            data.recommendations || [];
        }

        let learningData = [];

        if (learningResponse.ok) {
          const data =
            await learningResponse.json();

          learningData = Array.isArray(data)
            ? data
            : data.programs || [];
        }

        setProfile(
          profileData.user || profileData
        );

        setAssessment(
          assessmentData
        );

        setRecommendations(
          recommendationData
        );

        setLearningPrograms(
          learningData
        );
      } catch (err) {
        console.error(
          "Career path error:",
          err
        );

        setError(
          err.message ||
            "Failed to load career guidance."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCareerData();
  }, []);

  // ==========================================
  // STUDENT DATA
  // ==========================================

  const technicalSkills =
    profile?.skills || [];

  const softSkills =
    profile?.softSkills || [];

  const interests =
    profile?.interests || [];

  const skillGaps =
    profile?.skillGaps || [];

  // ==========================================
  // NORMALIZATION
  // ==========================================

  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .trim();

  const studentSkillNames = useMemo(() => {
    return [
      ...technicalSkills.map(
        (skill) => skill.name
      ),
      ...softSkills.map(
        (skill) => skill.name
      ),
    ]
      .filter(Boolean)
      .map(normalize);
  }, [
    technicalSkills,
    softSkills,
  ]);

  const studentInterests =
    useMemo(() => {
      return interests
        .filter(Boolean)
        .map(normalize);
    }, [interests]);

  const studentGaps =
    useMemo(() => {
      return skillGaps
        .filter(Boolean)
        .map(normalize);
    }, [skillGaps]);

  // ==========================================
  // CAREER PATH SCORING
  // ==========================================

  const careerPaths = useMemo(() => {
    return CAREER_PATHS.map(
      (career) => {
        const normalizedSkills =
          career.skills.map(
            normalize
          );

        const matchedSkills =
          normalizedSkills.filter(
            (skill) =>
              studentSkillNames.includes(
                skill
              )
          );

        const missingSkills =
          normalizedSkills.filter(
            (skill) =>
              !studentSkillNames.includes(
                skill
              )
          );

        const relevantInterests =
          career.keywords.filter(
            (keyword) =>
              studentInterests.some(
                (interest) =>
                  interest.includes(
                    keyword
                  ) ||
                  keyword.includes(
                    interest
                  )
              )
          );

        const relevantGaps =
          missingSkills.filter(
            (skill) =>
              studentGaps.includes(
                skill
              )
          );

        const skillScore =
          normalizedSkills.length >
          0
            ? (matchedSkills.length /
                normalizedSkills.length) *
              70
            : 0;

        const interestScore =
          Math.min(
            relevantInterests.length *
              5,
            15
          );

        const gapAwarenessScore =
          Math.min(
            relevantGaps.length *
              3,
            15
          );

        const score = Math.min(
          100,
          Math.round(
            skillScore +
              interestScore +
              gapAwarenessScore
          )
        );

        return {
          ...career,
          score,
          matchedSkills,
          missingSkills,
          relevantInterests,
          relevantGaps,
        };
      }
    ).sort(
      (a, b) =>
        b.score - a.score
    );
  }, [
    studentSkillNames,
    studentInterests,
    studentGaps,
  ]);

  const topCareer =
    careerPaths[0] || null;

  // ==========================================
  // PERSONALIZED NEXT SKILLS
  // ==========================================

  const nextSkills = useMemo(() => {
    if (!topCareer) {
      return [];
    }

    return topCareer.missingSkills
      .filter((skill) => {
        return !studentGaps.includes(
          skill
        );
      })
      .slice(0, 5);
  }, [
    topCareer,
    studentGaps,
  ]);

  // ==========================================
  // LEARNING PROGRAMS FOR TOP CAREER
  // ==========================================

  const relevantLearning =
    useMemo(() => {
      if (!topCareer) {
        return [];
      }

      const targetSkills =
        topCareer.skills.map(
          normalize
        );

      return learningPrograms
        .map((program) => {
          const programSkills =
            (
              program.skills || []
            ).map(normalize);

          const matched =
            programSkills.filter(
              (skill) =>
                targetSkills.includes(
                  skill
                )
            );

          const gapMatch =
            programSkills.filter(
              (skill) =>
                studentGaps.includes(
                  skill
                )
            );

          return {
            ...program,
            relevance:
              matched.length * 2 +
              gapMatch.length * 3,
          };
        })
        .filter(
          (program) =>
            program.relevance > 0
        )
        .sort(
          (a, b) =>
            b.relevance -
            a.relevance
        )
        .slice(0, 3);
    }, [
      learningPrograms,
      topCareer,
      studentGaps,
    ]);

  // ==========================================
  // INTERNSHIP / OPPORTUNITY INSIGHT
  // ==========================================

  const opportunityInsight =
    useMemo(() => {
      if (
        recommendations.length ===
        0
      ) {
        return null;
      }

      const averageMatch =
        Math.round(
          recommendations.reduce(
            (total, item) =>
              total +
              (item.matchPercentage ||
                0),
            0
          ) /
            recommendations.length
        );

      const highMatchCount =
        recommendations.filter(
          (item) =>
            item.matchPercentage >=
            70
        ).length;

      return {
        averageMatch,
        highMatchCount,
        total:
          recommendations.length,
      };
    }, [
      recommendations,
    ]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <p className="student-label">
              CAREER GUIDANCE
            </p>

            <h2>
              Building your career path...
            </h2>

            <p>
              SkillBridge is analyzing
              your skills, interests,
              skill gaps and available
              opportunities.
            </p>
          </section>
        </main>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-profile-recommendation">
              <div>
                <p className="student-label">
                  CAREER GUIDANCE
                </p>

                <h2>
                  Unable to load career path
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
              CAREER GUIDANCE
            </p>

            <h1>
              Your path to{" "}
              <span>what's next.</span>
            </h1>

            <p className="student-header-description">
              SkillBridge analyzes your
              current skills, interests,
              assessment results and
              industry requirements to
              help you understand possible
              career directions.
            </p>
          </div>
        </header>

        {/* ========================================
            TOP CAREER PATH
        ======================================== */}

        {topCareer && (
          <section className="student-section">
            <div className="student-recommendation-summary">

              <div>
                <p className="student-label">
                  RECOMMENDED CAREER TRACK
                </p>

                <h2>
                  {topCareer.title}
                </h2>

                <p>
                  {topCareer.description}
                </p>

                <div className="student-tags">
                  {topCareer.skills
                    .slice(0, 6)
                    .map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}
                </div>
              </div>

              <div className="student-match-score">
                <strong>
                  {topCareer.score}%
                </strong>

                <span>
                  Profile Alignment
                </span>
              </div>

            </div>
          </section>
        )}

        {/* ========================================
            OPPORTUNITY INSIGHT
        ======================================== */}

        {opportunityInsight && (
          <section className="student-section">
            <div className="student-stats">

              <div className="student-stat-card">
                <span>
                  AVAILABLE OPPORTUNITIES
                </span>

                <strong>
                  {
                    opportunityInsight.total
                  }
                </strong>

                <small>
                  Opportunities analyzed
                </small>
              </div>

              <div className="student-stat-card">
                <span>
                  AVERAGE MATCH
                </span>

                <strong>
                  {
                    opportunityInsight.averageMatch
                  }%
                </strong>

                <small>
                  Across current recommendations
                </small>
              </div>

              <div className="student-stat-card">
                <span>
                  STRONG MATCHES
                </span>

                <strong>
                  {
                    opportunityInsight.highMatchCount
                  }
                </strong>

                <small>
                  Opportunities at 70%+
                </small>
              </div>

              <div className="student-stat-card">
                <span>
                  SKILLS TRACKED
                </span>

                <strong>
                  {
                    studentSkillNames.length
                  }
                </strong>

                <small>
                  Current profile skills
                </small>
              </div>

            </div>
          </section>
        )}

        {/* ========================================
            CAREER OPTIONS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                POSSIBLE DIRECTIONS
              </p>

              <h2>
                Career tracks based on your profile
              </h2>
            </div>

          </div>

          <div className="student-recommendation-grid">

            {careerPaths
              .slice(0, 4)
              .map(
                (
                  career,
                  index
                ) => (
                  <div
                    className="student-recommendation-card"
                    key={career.id}
                  >

                    <div className="student-recommendation-top">

                      <div className="student-card-icon">
                        {index === 0
                          ? "◇"
                          : index === 1
                          ? "◈"
                          : index === 2
                          ? "▣"
                          : "◆"}
                      </div>

                      <span className="student-match-badge">
                        {career.score}% ALIGNMENT
                      </span>

                    </div>

                    <h3>
                      {
                        career.title
                      }
                    </h3>

                    <p>
                      {
                        career.description
                      }
                    </p>

                    <div className="student-tags">

                      {career.matchedSkills
                        .slice(0, 4)
                        .map(
                          (
                            skill
                          ) => (
                            <span
                              key={
                                skill
                              }
                            >
                              ✓ {skill}
                            </span>
                          )
                        )}

                    </div>

                    <p
                      style={{
                        marginTop:
                          "14px",
                      }}
                    >
                      <strong>
                        {
                          career.missingSkills
                            .length
                        }
                      </strong>{" "}
                      target skills still
                      needed for this
                      track.
                    </p>

                  </div>
                )
              )}

          </div>
        </section>

        {/* ========================================
            NEXT SKILLS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                NEXT SKILLS
              </p>

              <h2>
                What to learn next
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/learning"
                )
              }
            >
              View Learning →
            </button>

          </div>

          {nextSkills.length >
          0 ? (
            <div className="student-gap-grid">

              {nextSkills.map(
                (skill) => (
                  <div
                    className="student-gap-card"
                    key={skill}
                  >
                    <strong>
                      {skill}
                    </strong>

                    <span>
                      Recommended
                    </span>

                    <p>
                      This skill is
                      part of the
                      requirements
                      for your
                      current
                      recommended
                      career track.
                    </p>
                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No additional target
                skills were identified
                for your current career
                track.
              </p>
            </div>
          )}
        </section>

        {/* ========================================
            LEARNING PROGRAMS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PERSONALIZED LEARNING
              </p>

              <h2>
                Programs that support
                your career path
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/learning"
                )
              }
            >
              View All →
            </button>

          </div>

          {relevantLearning.length >
          0 ? (
            <div className="student-recommendation-grid">

              {relevantLearning.map(
                (program) => (
                  <div
                    className="student-recommendation-learning"
                    key={
                      program._id
                    }
                  >

                    <div className="student-card-icon">
                      ◈
                    </div>

                    <span>
                      {program.category ||
                        "LEARNING"}
                    </span>

                    <h3>
                      {
                        program.title
                      }
                    </h3>

                    <p>
                      {
                        program.description
                      }
                    </p>

                    <div className="student-tags">
                      {(
                        program.skills ||
                        []
                      )
                        .slice(
                          0,
                          4
                        )
                        .map(
                          (
                            skill
                          ) => (
                            <span
                              key={
                                skill
                              }
                            >
                              {
                                skill
                              }
                            </span>
                          )
                        )}
                    </div>

                    <button
                      onClick={() =>
                        navigate(
                          "/student/learning"
                        )
                      }
                    >
                      Explore Learning →
                    </button>

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No matching learning
                programs are currently
                available for this career
                track.
              </p>

              <button
                className="student-action"
                onClick={() =>
                  navigate(
                    "/student/learning"
                  )
                }
              >
                Browse Learning →
              </button>
            </div>
          )}
        </section>

        {/* ========================================
            SKILL GAPS
        ======================================== */}

        <section className="student-section">
          <div className="student-section-heading">

            <div>
              <p className="student-label">
                CURRENT GAPS
              </p>

              <h2>
                Skills affecting your
                career readiness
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

          {studentGaps.length >
          0 ? (
            <div className="student-gap-grid">

              {studentGaps.map(
                (gap) => (
                  <div
                    className="student-gap-card"
                    key={gap}
                  >

                    <strong>
                      {gap}
                    </strong>

                    <span>
                      Development Area
                    </span>

                    <p>
                      Strengthening
                      this area may
                      improve your
                      alignment with
                      relevant
                      opportunities.
                    </p>

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="student-portfolio-about">
              <p>
                No skill gaps are
                currently recorded in
                your profile.
              </p>
            </div>
          )}
        </section>

        {/* ========================================
            ACTION PLAN
        ======================================== */}

        <section className="student-section">

          <div className="student-profile-recommendation">

            <div>
              <p className="student-label">
                YOUR NEXT STEP
              </p>

              <h2>
                Turn your career direction
                into action.
              </h2>

              <p>
                Complete relevant learning
                programs, strengthen your
                identified skill gaps and
                keep your portfolio updated
                as your capabilities grow.
              </p>
            </div>

            <div
              style={{
                display:
                  "flex",
                gap: "12px",
                flexWrap:
                  "wrap",
              }}
            >

              <button
                onClick={() =>
                  navigate(
                    "/student/learning"
                  )
                }
              >
                Start Learning →
              </button>

              <button
                onClick={() =>
                  navigate(
                    "/student/opportunities"
                  )
                }
              >
                Explore Opportunities →
              </button>

            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default CareerPath;