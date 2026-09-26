import { useEffect, useState } from "react";
import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function parseAIAnalysis(text) {
  const sections = {
    summary: "",
    strengths: [],
    skillGaps: [],
    actionPlan: [],
    careerNote: "",
  };

  if (!text || typeof text !== "string") {
    return sections;
  }

  const normalized = text
    .replace(/\r\n/g, "\n")
    .trim();

  const sectionNames = [
    "SUMMARY",
    "STRENGTHS",
    "SKILL_GAPS",
    "ACTION_PLAN",
    "CAREER_NOTE",
  ];

  const sectionMap = {};

  sectionNames.forEach((name, index) => {
    const start = normalized.indexOf(name);

    if (start === -1) {
      return;
    }

    const contentStart =
      start + name.length;

    let contentEnd =
      normalized.length;

    for (
      let nextIndex = index + 1;
      nextIndex < sectionNames.length;
      nextIndex += 1
    ) {
      const nextName =
        sectionNames[nextIndex];

      const nextStart =
        normalized.indexOf(
          nextName,
          contentStart,
        );

      if (nextStart !== -1) {
        contentEnd = nextStart;
        break;
      }
    }

    sectionMap[name] = normalized
      .slice(contentStart, contentEnd)
      .trim();
  });

  sections.summary =
    sectionMap.SUMMARY || "";

  sections.careerNote =
    sectionMap.CAREER_NOTE || "";

  const parseList = (value) => {
    if (!value) {
      return [];
    }

    return value
      .split("\n")
      .map((line) =>
        line
          .replace(/^[-•*]\s*/, "")
          .replace(/^\d+[.)]\s*/, "")
          .trim(),
      )
      .filter(Boolean);
  };

  sections.strengths = parseList(
    sectionMap.STRENGTHS,
  );

  sections.skillGaps = parseList(
    sectionMap.SKILL_GAPS,
  );

  sections.actionPlan = parseList(
    sectionMap.ACTION_PLAN,
  );

  return sections;
}

function MatchExplanation() {
  const [recommendations, setRecommendations] =
    useState([]);

  const [aiAnalysis, setAiAnalysis] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [aiLoading, setAiLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [aiError, setAiError] =
    useState("");

  const token =
    localStorage.getItem("token");

  useEffect(() => {
    const fetchMatchData = async () => {
      try {
        if (!token) {
          throw new Error(
            "Please login again.",
          );
        }

        const response = await fetch(
          "http://localhost:5000/api/recommendations/student",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch recommendations.",
          );
        }

        const recommendationData =
          data.recommendations || [];

        setRecommendations(
          recommendationData,
        );

        const firstMatch =
          recommendationData[0];

        const opportunityId =
          firstMatch?.opportunity?._id ||
          firstMatch?.opportunity?.id;

        if (!opportunityId) {
          return;
        }

        /*
          Fetch the AI-assisted analysis using
          the same opportunity.
        */
        setAiLoading(true);
        setAiError("");

        try {
          const aiResponse =
            await fetch(
              `http://localhost:5000/api/ai/skill-gap-analysis/${opportunityId}`,
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

          const aiData =
            await aiResponse.json();

          if (!aiResponse.ok) {
            throw new Error(
              aiData.message ||
                "Failed to generate AI analysis.",
            );
          }

          setAiAnalysis(aiData);
        } catch (aiErr) {
          console.error(
            "AI analysis error:",
            aiErr,
          );

          setAiError(
            aiErr.message ||
              "AI analysis is temporarily unavailable.",
          );
        } finally {
          setAiLoading(false);
        }
      } catch (fetchError) {
        console.error(
          "Match explanation error:",
          fetchError,
        );

        setError(
          fetchError.message ||
            "Failed to load match explanation.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMatchData();
  }, [token]);

  const selectedMatch =
    recommendations.length > 0
      ? recommendations[0]
      : null;

  const opportunity =
    aiAnalysis?.opportunity ||
    selectedMatch?.opportunity ||
    null;

  const matchedSkills =
    aiAnalysis?.match?.matchedSkills ||
    selectedMatch?.matchedSkills ||
    [];

  const missingSkills =
    aiAnalysis?.match?.missingSkills ||
    selectedMatch?.missingSkills ||
    [];

  const matchPercentage =
    aiAnalysis?.match?.percentage ??
    selectedMatch?.matchPercentage ??
    0;

  const parsedAI =
    parseAIAnalysis(
      aiAnalysis?.aiAnalysis || "",
    );

  const fallbackSummary =
    matchedSkills.length > 0
      ? `Your profile currently matches ${matchPercentage}% of the required skills for this opportunity. Your existing ${matchedSkills
          .slice(0, 2)
          .join(" and ")} skills provide a useful foundation.`
      : `Your profile currently has a ${matchPercentage}% skill match for this opportunity. Focus on the listed skill gaps before applying to improve alignment.`;

  const fallbackStrengths =
    matchedSkills.length > 0
      ? matchedSkills
          .slice(0, 4)
          .map(
            (skill) =>
              `${skill} is already present in your profile and matches this opportunity.`,
          )
      : [
          "Your SkillBridge profile and assessment provide a baseline for targeted development.",
        ];

  const fallbackGaps =
    missingSkills.length > 0
      ? missingSkills
          .slice(0, 5)
          .map(
            (skill) =>
              `${skill} is required for this opportunity but is not currently present in your recorded profile.`,
          )
      : [
          "No major required-skill gaps were identified.",
        ];

  const fallbackActionPlan =
    missingSkills.length > 0
      ? [
          `Prioritize ${missingSkills
            .slice(0, 2)
            .join(" and ")}.`,
          "Build practical projects using the missing competencies.",
          "Complete relevant learning programs.",
          "Update your SkillBridge profile after acquiring new skills.",
          "Recheck your opportunity match after development.",
        ]
      : [
          "Continue strengthening your current skills.",
          "Build practical projects relevant to the target role.",
          "Keep your SkillBridge profile updated.",
          "Explore related opportunities.",
        ];

  const summary =
    parsedAI.summary ||
    fallbackSummary;

  const strengths =
    parsedAI.strengths.length > 0
      ? parsedAI.strengths
      : fallbackStrengths;

  const skillGapDetails =
    parsedAI.skillGaps.length > 0
      ? parsedAI.skillGaps
      : fallbackGaps;

  const actionPlan =
    parsedAI.actionPlan.length > 0
      ? parsedAI.actionPlan
      : fallbackActionPlan;

  const careerNote =
    parsedAI.careerNote ||
    "Use the identified skill gaps to guide your learning path and future opportunity choices.";

  const getPriority = (index) => {
    if (index === 0) {
      return "HIGH PRIORITY";
    }

    if (index === 1) {
      return "MEDIUM PRIORITY";
    }

    return "LOW PRIORITY";
  };

  const getPriorityClass = (index) => {
    if (index === 0) {
      return "high";
    }

    if (index === 1) {
      return "medium";
    }

    return "low";
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <div
            style={{
              padding: "40px",
              fontSize: "18px",
            }}
          >
            Analyzing your profile...
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <div className="dashboard-error">
            {error}
          </div>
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
              AI-ASSISTED SKILL ANALYSIS
            </p>

            <h1>
              Understand your{" "}
              <span>career match.</span>
            </h1>

            <p className="student-header-description">
              SkillBridge compares your current
              profile with industry requirements,
              identifies skill gaps and provides
              personalized development guidance.
            </p>
          </div>
        </header>

        {/* ================= SELECTED OPPORTUNITY ================= */}

        <section className="student-section">
          <div className="student-match-opportunity">
            <div className="student-card-icon">
              ◇
            </div>

            <div>
              <p className="student-label">
                BEST MATCHING OPPORTUNITY
              </p>

              <h2>
                {opportunity
                  ? opportunity.title
                  : "No opportunity available"}
              </h2>

              <p>
                {opportunity?.organization ||
                  "Add skills to receive recommendations"}
              </p>
            </div>

            <div className="student-match-score">
              <strong>
                {matchPercentage}%
              </strong>

              <span>
                Overall Match
              </span>
            </div>
          </div>
        </section>

        {/* ================= AI STATUS ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                INTELLIGENT PROFILE ANALYSIS
              </p>

              <h2>
                What SkillBridge found
              </h2>
            </div>
          </div>

          {aiLoading && (
            <div
              className="student-match-overview-card"
              style={{
                marginBottom: "20px",
              }}
            >
              <span>
                Generating personalized analysis...
              </span>
            </div>
          )}

          {aiError && (
            <div
              className="dashboard-error"
              style={{
                marginBottom: "20px",
              }}
            >
              {aiError}
            </div>
          )}

          <div className="student-match-overview-grid">
            <div className="student-match-overview-card">
              <strong>
                {matchedSkills.length}
              </strong>

              <span>
                Skills Matched
              </span>

              <p>
                Skills already present in your
                profile that match the opportunity
                requirements.
              </p>
            </div>

            <div className="student-match-overview-card">
              <strong>
                {missingSkills.length}
              </strong>

              <span>
                Skill Gaps
              </span>

              <p>
                Required skills that are currently
                missing from your profile.
              </p>
            </div>

            <div className="student-match-overview-card">
              <strong>
                {matchPercentage}%
              </strong>

              <span>
                Current Match
              </span>

              <p>
                Your current skill coverage against
                the selected opportunity.
              </p>
            </div>
          </div>
        </section>

        {/* ================= AI SUMMARY ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                AI ANALYSIS
              </p>

              <h2>
                Your personalized assessment
              </h2>
            </div>
          </div>

          <div className="student-profile-recommendation">
            <div>
              <p className="student-label">
                SUMMARY
              </p>

              <p>
                {summary}
              </p>
            </div>
          </div>
        </section>

        {/* ================= MATCHED SKILLS ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                YOUR STRENGTHS
              </p>

              <h2>
                Skills you already have
              </h2>
            </div>
          </div>

          <div className="student-skill-grid">
            {matchedSkills.length === 0 ? (
              <div className="student-skill-card">
                <strong>
                  No direct matches yet
                </strong>

                <small>
                  Add relevant skills to your profile
                  to improve your opportunity match.
                </small>
              </div>
            ) : (
              matchedSkills.map(
                (skill, index) => (
                  <div
                    className="student-skill-card"
                    key={`${skill}-${index}`}
                  >
                    <div className="student-skill-top">
                      <strong>
                        {skill}
                      </strong>

                      <span>
                        ✓
                      </span>
                    </div>

                    <div className="student-progress">
                      <div
                        className="student-progress-fill"
                        style={{
                          width: "100%",
                        }}
                      />
                    </div>

                    <small>
                      Matched requirement
                    </small>
                  </div>
                ),
              )
            )}
          </div>
        </section>

        {/* ================= AI SKILL GAPS ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                AI PRIORITIES
              </p>

              <h2>
                Skills that can improve your match
              </h2>
            </div>
          </div>

          <div className="student-match-improvements">
            {missingSkills.length === 0 ? (
              <div className="student-match-improvement">
                <div>
                  <strong>
                    No major skill gaps detected
                  </strong>

                  <p>
                    Your profile covers the current
                    opportunity requirements.
                  </p>
                </div>

                <span>
                  READY
                </span>
              </div>
            ) : (
              skillGapDetails.map(
                (gap, index) => (
                  <div
                    className="student-match-improvement"
                    key={`${gap}-${index}`}
                  >
                    <div>
                      <strong>
                        {missingSkills[index] ||
                          `Priority ${index + 1}`}
                      </strong>

                      <p>
                        {gap}
                      </p>
                    </div>

                    <span
                      className={`priority-${getPriorityClass(
                        index,
                      )}`}
                    >
                      {getPriority(index)}
                    </span>
                  </div>
                ),
              )
            )}
          </div>
        </section>

        {/* ================= CAREER INSIGHTS ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                AI CAREER INSIGHTS
              </p>

              <h2>
                Why this match matters
              </h2>
            </div>
          </div>

          <div className="student-insight-grid">
            <div className="student-insight-card">
              <span>
                01
              </span>

              <h3>
                Build on your strengths
              </h3>

              <p>
                {strengths[0] ||
                  "Continue developing the skills already present in your profile."}
              </p>
            </div>

            <div className="student-insight-card">
              <span>
                02
              </span>

              <h3>
                Close the highest-priority gaps
              </h3>

              <p>
                {skillGapDetails[0] ||
                  "Focus on the most relevant missing competencies first."}
              </p>
            </div>

            <div className="student-insight-card">
              <span>
                03
              </span>

              <h3>
                Follow a targeted learning path
              </h3>

              <p>
                Your learning should be driven by
                the skills required for the roles
                and opportunities you are targeting.
              </p>
            </div>
          </div>
        </section>

        {/* ================= AI ACTION PLAN ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                PERSONALIZED ACTION PLAN
              </p>

              <h2>
                Improve your career readiness
              </h2>
            </div>
          </div>

          <div className="student-profile-recommendation">
            <div>
              <p className="student-label">
                NEXT STEPS
              </p>

              <div>
                {actionPlan
                  .slice(0, 5)
                  .map(
                    (action, index) => (
                      <p
                        key={`action-${index}`}
                        style={{
                          marginBottom:
                            "8px",
                        }}
                      >
                        <strong>
                          {index + 1}.
                        </strong>{" "}
                        {action}
                      </p>
                    ),
                  )}
              </div>
            </div>

            <button
              onClick={() =>
                (window.location.href =
                  "/student/learning")
              }
            >
              View Learning Path →
            </button>
          </div>
        </section>

        {/* ================= CAREER NOTE ================= */}

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                CAREER NOTE
              </p>

              <h2>
                Personalized direction
              </h2>
            </div>
          </div>

          <div className="student-profile-recommendation">
            <div>
              <p>
                {careerNote}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MatchExplanation;