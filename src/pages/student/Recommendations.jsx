import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function Recommendations() {
  const navigate = useNavigate();

  const [recommendations, setRecommendations] = useState([]);
const [studentSkills, setStudentSkills] = useState([]);

const [applications, setApplications] = useState([]);

const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const [applyingId, setApplyingId] = useState(null);
const [applicationMessage, setApplicationMessage] = useState("");

const [aiAnalysis, setAiAnalysis] = useState("");
const [aiLoading, setAiLoading] = useState(false);

  // ==========================================
  // FETCH RECOMMENDATIONS
  // ==========================================

  useEffect(() => {
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const [recommendationsResponse, applicationsResponse] =
        await Promise.all([
          fetch(
            "http://localhost:5000/api/recommendations/student",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),

          fetch(
            "http://localhost:5000/api/applications/my",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),
        ]);

      const recommendationsData =
        await recommendationsResponse.json();

      const applicationsData =
        await applicationsResponse.json();

      if (!recommendationsResponse.ok) {
        throw new Error(
          recommendationsData.message ||
            "Failed to fetch recommendations."
        );
      }

      if (!applicationsResponse.ok) {
        throw new Error(
          applicationsData.message ||
            "Failed to fetch applications."
        );
      }

      setStudentSkills(
        recommendationsData.studentSkills || []
      );

      setRecommendations(
        recommendationsData.recommendations || []
      );

      setApplications(
        applicationsData.applications || []
      );

    } catch (err) {
      console.error("Recommendation error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  // ==========================================
  // APPLY FOR OPPORTUNITY
  // ==========================================

  const handleApply = async (opportunityId) => {
  try {
    setApplyingId(opportunityId);
    setApplicationMessage("");

    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/applications/${opportunityId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          coverLetter: "",
          resumeUrl: "",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to apply."
      );
    }

    // Add the new application to the current page
    if (data.application) {
      setApplications((currentApplications) => [
        ...currentApplications,
        data.application,
      ]);
    } else {
      // If backend doesn't return the application,
      // refresh the applications list.
      const refreshResponse = await fetch(
        "http://localhost:5000/api/applications/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const refreshData =
        await refreshResponse.json();

      if (refreshResponse.ok) {
        setApplications(
          refreshData.applications || []
        );
      }
    }

    setApplicationMessage(
      "Application submitted successfully."
    );

  } catch (err) {
    console.error("Application error:", err);

    setApplicationMessage(err.message);

    // Refresh applications even if the API says
    // the student has already applied.
    try {
      const token = localStorage.getItem("token");

      const refreshResponse = await fetch(
        "http://localhost:5000/api/applications/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const refreshData =
        await refreshResponse.json();

      if (refreshResponse.ok) {
        setApplications(
          refreshData.applications || []
        );
      }
    } catch (refreshError) {
      console.error(
        "Application refresh error:",
        refreshError
      );
    }

  } finally {
    setApplyingId(null);
  }
};
const getApplicationForOpportunity = (opportunityId) => {
  return applications.find((application) => {
    const applicationOpportunity =
      application.opportunity;

    const applicationOpportunityId =
      typeof applicationOpportunity === "object"
        ? applicationOpportunity?._id
        : applicationOpportunity;

    return (
      applicationOpportunityId === opportunityId
    );
  });
};
  // ==========================================
  // TOP MATCH
  // ==========================================

  const topMatch =
    recommendations.length > 0
      ? recommendations[0]
      : null;

      // ==========================================
// AI ANALYSIS FOR TOP MATCH
// ==========================================

useEffect(() => {
  const fetchAIAnalysis = async () => {
    if (!topMatch?.opportunity?._id) {
      return;
    }

    try {
      setAiLoading(true);
      setAiAnalysis("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/ai/skill-gap-analysis/${topMatch.opportunity._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to generate AI analysis."
        );
      }

      setAiAnalysis(data.aiAnalysis || "");
    } catch (err) {
      console.error("AI analysis error:", err);

      setAiAnalysis(
        "AI analysis is temporarily unavailable."
      );
    } finally {
      setAiLoading(false);
    }
  };

  fetchAIAnalysis();
}, [topMatch]);
  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <div className="student-section">
            <h2>Loading recommendations...</h2>
            <p>
              SkillBridge is analyzing your skills against
              available opportunities.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              RECOMMENDATIONS
            </p>

            <h1>
              Opportunities matched <span>for you.</span>
            </h1>

            <p className="student-header-description">
              Discover internships, jobs and learning opportunities
              based on your skills, career interests and readiness.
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
                  Unable to load recommendations
                </h2>

                <p>
                  {error}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= APPLICATION MESSAGE ================= */}

        {applicationMessage && (
          <section className="student-section">
            <div className="student-recommendation-banner">
              <div>
                <p className="student-label">
                  APPLICATION
                </p>

                <p>
                  {applicationMessage}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= MATCH SUMMARY ================= */}

        <section className="student-section">

          <div className="student-recommendation-summary">

            <div>
              <p className="student-label">
                PERSONALIZED MATCHING
              </p>

              <h2>
                Your recommendations are based on your skill profile
              </h2>

              <p>
                SkillBridge compares your skills with the requirements
                of available opportunities and identifies both your
                strengths and skill gaps.
              </p>

              <p>
                <strong>
                  Skills currently tracked:
                </strong>{" "}
                {studentSkills.length}
              </p>
            </div>

            <div className="student-match-score">

              <strong>
                {topMatch
                  ? `${topMatch.matchPercentage}%`
                  : "0%"}
              </strong>

              <span>
                Top Match
              </span>

            </div>

          </div>

        </section>


        {/* ================= INTERNSHIPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                OPPORTUNITIES
              </p>

              <h2>
                Recommended opportunities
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
              Back to Top ↑
            </button>

          </div>


          <div className="student-recommendation-grid">

            {recommendations.length === 0 ? (

              <div className="student-recommendation-card">

                <h3>
                  No opportunities available
                </h3>

                <p>
                  There are currently no open opportunities
                  matching your profile.
                </p>

              </div>

            ) : (

              recommendations.map((item, index) => {

                const opportunity = item.opportunity;

                return (
                  <div
                    className="student-recommendation-card"
                    key={opportunity._id}
                  >

                    {/* TOP */}

                    <div className="student-recommendation-top">

                      <div className="student-card-icon">
                        {index === 0
                          ? "◇"
                          : index === 1
                          ? "◈"
                          : "▣"}
                      </div>

                      <span className="student-match-badge">
                        {item.matchPercentage}% MATCH
                      </span>

                    </div>


                    {/* TITLE */}

                    <h3>
                      {opportunity.title}
                    </h3>

                    <p className="student-company">
                      {opportunity.organization}
                    </p>

                    <p>
                      {opportunity.description}
                    </p>


                    {/* REQUIRED SKILLS */}

                    <div className="student-tags">

                      {opportunity.skillsRequired?.map(
                        (skill) => {

                          const matched =
                            item.matchedSkills?.some(
                              (matchedSkill) =>
                                matchedSkill.toLowerCase() ===
                                skill.toLowerCase()
                            );

                          return (
                            <span
                              key={skill}
                              title={
                                matched
                                  ? "You have this skill"
                                  : "Skill gap"
                              }
                            >
                              {matched ? "✓ " : "○ "}
                              {skill}
                            </span>
                          );
                        }
                      )}

                    </div>


                    {/* MATCH / GAP INFORMATION */}

                    {item.matchedSkills?.length > 0 && (
                      <div>
                        <p>
                          <strong>
                            Skills you have:
                          </strong>{" "}
                          {item.matchedSkills.join(", ")}
                        </p>
                      </div>
                    )}

                    {item.missingSkills?.length > 0 && (
                      <div>
                        <p>
                          <strong>
                            Skills to develop:
                          </strong>{" "}
                          {item.missingSkills.join(", ")}
                        </p>
                      </div>
                    )}

                    {item.missingSkills?.length === 0 && (
                      <div>
                        <p>
                          <strong>
                            ✓ You meet all listed skill requirements.
                          </strong>
                        </p>
                      </div>
                    )}


                    {/* DETAILS */}

                    <div className="student-recommendation-details">

                      {opportunity.duration && (
                        <span>
                          {opportunity.duration}
                        </span>
                      )}

                      {opportunity.mode && (
                        <span>
                          {opportunity.mode}
                        </span>
                      )}

                      {opportunity.stipend > 0 ? (
                        <span>
                          ₹{opportunity.stipend}
                        </span>
                      ) : (
                        <span>
                          Unpaid
                        </span>
                      )}

                    </div>


                    {/* APPLY */}

                    {(() => {
  const existingApplication =
    getApplicationForOpportunity(
      opportunity._id
    );

  if (applyingId === opportunity._id) {
    return (
      <button disabled>
        Applying...
      </button>
    );
  }

  if (existingApplication) {
    return (
      <button
        disabled
        style={{
          cursor: "default",
          opacity: 0.8,
        }}
      >
        ✓ {existingApplication.status}
      </button>
    );
  }

  return (
    <button
      onClick={() =>
        handleApply(opportunity._id)
      }
    >
      Apply Now →
    </button>
  );
})()}

                  </div>
                );
              })

            )}

          </div>

        </section>


        {/* ================= WHY MATCH ================= */}

        {topMatch && (
          <section className="student-section">

            <div className="student-section-heading">

              <div>
                <p className="student-label">
                  MATCH EXPLANATION
                </p>

                <h2>
                  Why this opportunity matches you
                </h2>
              </div>

            </div>


            <div className="student-match-explanation">

              <div className="student-match-explanation-header">

                <div>

                  <span className="student-match-badge">
                    {topMatch.matchPercentage}% MATCH
                  </span>

                  <h3>
                    {topMatch.opportunity.title}
                  </h3>

                  <p>
                    {topMatch.opportunity.organization}
                  </p>

                </div>

              </div>


              <div className="student-match-factors">

                {/* MATCHED SKILLS */}

                {topMatch.matchedSkills?.map(
                  (skill) => (

                    <div
                      className="student-match-factor"
                      key={`matched-${skill}`}
                    >

                      <div>

                        <strong>
                          {skill}
                        </strong>

                        <span>
                          Your skill
                        </span>

                      </div>

                      <strong>
                        ✓
                      </strong>

                    </div>

                  )
                )}


                {/* MISSING SKILLS */}

                {topMatch.missingSkills?.map(
                  (skill) => (

                    <div
                      className="student-match-factor"
                      key={`missing-${skill}`}
                    >

                      <div>

                        <strong>
                          {skill}
                        </strong>

                        <span>
                          Skill gap
                        </span>

                      </div>

                      <strong>
                        Improve
                      </strong>

                    </div>

                  )
                )}

              </div>


              <div className="student-match-insight">

                <span>
                  ◆
                </span>

                <p>

                  {topMatch.missingSkills?.length > 0
                    ? `You currently match ${
                        topMatch.matchedSkills?.length || 0
                      } of ${
                        topMatch.opportunity
                          .skillsRequired?.length || 0
                      } required skills. Developing ${
                        topMatch.missingSkills.join(", ")
                      } could improve your eligibility for this opportunity.`
                    : "You currently meet all the listed skill requirements for this opportunity."}

                </p>

              </div>

              {/* ================= AI ANALYSIS ================= */}

<div
  className="student-profile-recommendation"
  style={{
    marginTop: "24px",
  }}
>
  <div>
    <p className="student-label">
      AI-ASSISTED ANALYSIS
    </p>

    <h3>
      Personalized career guidance
    </h3>

    {aiLoading ? (
      <p>
        Generating personalized analysis...
      </p>
    ) : aiAnalysis ? (
      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
          lineHeight: "1.7",
          margin: 0,
        }}
      >
        {aiAnalysis}
      </pre>
    ) : (
      <p>
        AI analysis is temporarily unavailable.
      </p>
    )}
  </div>
</div>

            </div>

          </section>
        )}


        {/* ================= LEARNING RECOMMENDATIONS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                LEARNING
              </p>

              <h2>
                Recommended learning for you
              </h2>
            </div>

            <button
              className="student-action"
              onClick={() => navigate("/student/learning")}
            >
              View Learning →
            </button>

          </div>


          <div className="student-recommendation-learning-grid">

            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ◈
              </div>

              <span>
                SKILL GAP
              </span>

              <h3>
                Develop missing skills
              </h3>

              <p>
                Focus on the skills identified as gaps in your
                recommended opportunities.
              </p>

              <button
                onClick={() => navigate("/student/skills")}
              >
                View Skill Profile →
              </button>

            </div>


            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ◇
              </div>

              <span>
                LEARNING
              </span>

              <h3>
                Industry-relevant learning
              </h3>

              <p>
                Explore learning programs that can help strengthen
                your profile for industry opportunities.
              </p>

              <button
                onClick={() => navigate("/student/learning")}
              >
                Start Learning →
              </button>

            </div>


            <div className="student-recommendation-learning">

              <div className="student-card-icon">
                ▣
              </div>

              <span>
                PROFILE
              </span>

              <h3>
                Improve your skill profile
              </h3>

              <p>
                Keep your skills, projects and certifications updated
                to receive better recommendations.
              </p>

              <button
                onClick={() => navigate("/student/profile")}
              >
                Update Profile →
              </button>

            </div>

          </div>

        </section>


        {/* ================= CAREER RECOMMENDATION ================= */}

        <section className="student-section">

          <div className="student-recommendation-banner">

            <div>

              <p className="student-label">
                CAREER INSIGHT
              </p>

              <h2>
                Build your profile around real industry requirements
              </h2>

              <p>
                SkillBridge identifies the skills required by available
                opportunities and shows you what to improve before
                applying.
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/student/career")
              }
            >
              View Career Path →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Recommendations;