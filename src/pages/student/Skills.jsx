import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const scoreToLevel = (score) => {
  if (score >= 90) return "Expert";
  if (score >= 70) return "Advanced";
  if (score >= 40) return "Intermediate";
  return "Beginner";
};

const levelToScore = (level) => {
  const scores = {
    Beginner: 25,
    Intermediate: 50,
    Advanced: 75,
    Expert: 100,
  };

  return scores[level] || 0;
};

function Skills() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [assessmentResult, setAssessmentResult] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkillsData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const [profileResponse, assessmentResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/users/me", {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }),

            fetch(
              "http://localhost:5000/api/assessments/result",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),
          ]);

        const profileData = await profileResponse.json();
        const assessmentData =
          await assessmentResponse.json();

        if (!profileResponse.ok) {
          throw new Error(
            profileData.message ||
              "Failed to load student profile."
          );
        }

        setProfile(profileData.user);

        if (assessmentResponse.ok) {
          setAssessmentResult(
            assessmentData.result || null
          );
        } else {
          setAssessmentResult(null);
        }
      } catch (err) {
        console.error("Skills page error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSkillsData();
  }, []);

  const technicalSkills = useMemo(() => {
    if (
      assessmentResult?.technicalSkills &&
      assessmentResult.technicalSkills.length > 0
    ) {
      return assessmentResult.technicalSkills;
    }

    return (
      profile?.skills?.map((skill) => ({
        name: skill.name,
        score: levelToScore(skill.level),
        level: skill.level,
      })) || []
    );
  }, [assessmentResult, profile]);

  const professionalSkills = useMemo(() => {
    if (
      assessmentResult?.professionalSkills &&
      assessmentResult.professionalSkills.length > 0
    ) {
      return assessmentResult.professionalSkills;
    }

    return (
      profile?.softSkills?.map((skill) => ({
        name: skill.name,
        score: levelToScore(skill.level),
        level: skill.level,
      })) || []
    );
  }, [assessmentResult, profile]);

  const allSkills = useMemo(
    () => [...technicalSkills, ...professionalSkills],
    [technicalSkills, professionalSkills]
  );

  const strongSkills = useMemo(
    () =>
      allSkills.filter(
        (skill) => Number(skill.score) >= 75
      ),
    [allSkills]
  );

  const skillGaps = useMemo(() => {
    const gapsFromAssessment =
      assessmentResult?.gaps || [];

    const gapsFromProfile =
      profile?.skillGaps || [];

    return [
      ...new Set([
        ...gapsFromAssessment,
        ...gapsFromProfile,
      ]),
    ];
  }, [assessmentResult, profile]);

  const technicalAverage = useMemo(() => {
    if (technicalSkills.length === 0) {
      return 0;
    }

    const total = technicalSkills.reduce(
      (sum, skill) => sum + Number(skill.score || 0),
      0
    );

    return Math.round(total / technicalSkills.length);
  }, [technicalSkills]);

  const professionalAverage = useMemo(() => {
    if (professionalSkills.length === 0) {
      return 0;
    }

    const total = professionalSkills.reduce(
      (sum, skill) => sum + Number(skill.score || 0),
      0
    );

    return Math.round(
      total / professionalSkills.length
    );
  }, [professionalSkills]);

  const getSkillStatus = (score) => {
    if (score >= 90) return "Expert";
    if (score >= 75) return "Strong";
    if (score >= 50) return "Developing";
    return "Needs Improvement";
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-question-card">
              <h2>
                Loading your skill profile...
              </h2>

              <p>
                SkillBridge is loading your latest
                assessment and profile data.
              </p>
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

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              SKILLS & ASSESSMENT
            </p>

            <h1>
              Build your <span>skill profile.</span>
            </h1>

            <p className="student-header-description">
              Understand your assessed capabilities,
              identify skill gaps and improve your
              industry readiness.
            </p>
          </div>

        </header>


        {/* ================= ERROR ================= */}

        {error && (
          <section className="student-section">
            <div className="student-assessment-note">
              <span>!</span>

              <p>
                {error}
              </p>
            </div>
          </section>
        )}


        {/* ================= SKILL SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL OVERVIEW
              </p>

              <h2>
                Your current proficiency
              </h2>
            </div>

            <button
              type="button"
              className="student-action"
              onClick={() =>
                navigate(
                  "/student/skill-assessment"
                )
              }
            >
              {assessmentResult
                ? "Retake Assessment →"
                : "Take Assessment →"}
            </button>

          </div>


          <div className="student-stats">

            <div className="student-stat-card">
              <span>
                TOTAL SKILLS
              </span>

              <strong>
                {allSkills.length}
              </strong>

              <small>
                Skills in your profile
              </small>
            </div>


            <div className="student-stat-card">
              <span>
                ASSESSMENT VERIFIED
              </span>

              <strong>
                {assessmentResult
                  ? allSkills.length
                  : 0}
              </strong>

              <small>
                Skills evaluated in assessment
              </small>
            </div>


            <div className="student-stat-card">
              <span>
                STRONG SKILLS
              </span>

              <strong>
                {strongSkills.length}
              </strong>

              <small>
                75% proficiency or above
              </small>
            </div>


            <div className="student-stat-card">
              <span>
                SKILL GAPS
              </span>

              <strong>
                {skillGaps.length}
              </strong>

              <small>
                Areas recommended for improvement
              </small>
            </div>

          </div>

        </section>


        {/* ================= ASSESSMENT SCORE ================= */}

        {assessmentResult && (
          <section className="student-section">

            <div className="student-recommendation-summary">

              <div>

                <p className="student-label">
                  LATEST ASSESSMENT
                </p>

                <h2>
                  Your assessed skill profile
                </h2>

                <p>
                  This profile is generated from your
                  latest technical, professional and
                  aptitude assessment.
                </p>

              </div>


              <div className="student-match-score">

                <strong>
                  {assessmentResult.overallScore}%
                </strong>

                <span>
                  Overall Score
                </span>

              </div>

            </div>

          </section>
        )}


        {/* ================= TECHNICAL SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                TECHNICAL SKILLS
              </p>

              <h2>
                Programming & development
              </h2>
            </div>

          </div>


          {technicalSkills.length === 0 ? (
            <div className="student-assessment-note">
              <span>◆</span>

              <p>
                Complete the skill assessment to
                generate your technical skill profile.
              </p>
            </div>
          ) : (
            <div className="student-skill-grid">

              {technicalSkills.map((skill) => {

                const score =
                  Number(skill.score) || 0;

                return (
                  <div
                    className="student-skill-card"
                    key={skill.name}
                  >

                    <div className="student-skill-top">

                      <h3>
                        {skill.name}
                      </h3>

                      <span>
                        {getSkillStatus(score)}
                      </span>

                    </div>


                    <div className="student-progress">

                      <div
                        className="student-progress-fill"
                        style={{
                          width: `${Math.min(
                            score,
                            100
                          )}%`,
                        }}
                      ></div>

                    </div>


                    <small>
                      {score}% proficiency •{" "}
                      {skill.level ||
                        scoreToLevel(score)}
                    </small>

                  </div>
                );
              })}

            </div>
          )}

        </section>


        {/* ================= PROFESSIONAL SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL SKILLS
              </p>

              <h2>
                Communication & collaboration
              </h2>
            </div>

          </div>


          {professionalSkills.length === 0 ? (
            <div className="student-assessment-note">
              <span>◆</span>

              <p>
                Complete the assessment to generate
                your professional skill profile.
              </p>
            </div>
          ) : (
            <div className="student-skill-grid">

              {professionalSkills.map((skill) => {

                const score =
                  Number(skill.score) || 0;

                return (
                  <div
                    className="student-skill-card"
                    key={skill.name}
                  >

                    <div className="student-skill-top">

                      <h3>
                        {skill.name}
                      </h3>

                      <span>
                        {getSkillStatus(score)}
                      </span>

                    </div>


                    <div className="student-progress">

                      <div
                        className="student-progress-fill"
                        style={{
                          width: `${Math.min(
                            score,
                            100
                          )}%`,
                        }}
                      ></div>

                    </div>


                    <small>
                      {score}% proficiency •{" "}
                      {skill.level ||
                        scoreToLevel(score)}
                    </small>

                  </div>
                );
              })}

            </div>
          )}

        </section>


        {/* ================= APTITUDE ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                APTITUDE
              </p>

              <h2>
                Logical & quantitative reasoning
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">

                <h3>
                  Aptitude Performance
                </h3>

                <span>
                  {assessmentResult
                    ? getSkillStatus(
                        assessmentResult.aptitudeScore
                      )
                    : "Not Assessed"}
                </span>

              </div>


              <div className="student-progress">

                <div
                  className="student-progress-fill"
                  style={{
                    width: `${
                      assessmentResult
                        ? assessmentResult.aptitudeScore
                        : 0
                    }%`,
                  }}
                ></div>

              </div>


              <small>
                {assessmentResult
                  ? `${assessmentResult.aptitudeScore}% assessment score`
                  : "Complete the assessment to measure aptitude"}
              </small>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL GAPS
              </p>

              <h2>
                Skills you should improve
              </h2>
            </div>

          </div>


          {skillGaps.length === 0 ? (
            <div className="student-assessment-note">
              <span>✓</span>

              <p>
                No assessment skill gaps have been
                identified yet.
              </p>
            </div>
          ) : (
            <div className="student-gap-grid">

              {skillGaps.map((skill) => (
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
                    Continue developing this skill
                    through practice, projects and
                    industry-relevant learning.
                  </p>

                </div>
              ))}

            </div>
          )}

        </section>


        {/* ================= PERFORMANCE SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PERFORMANCE SUMMARY
              </p>

              <h2>
                Your assessment breakdown
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>
                  Technical
                </h3>

                <span>
                  {assessmentResult
                    ? `${assessmentResult.technicalScore}%`
                    : "—"}
                </span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{
                    width: `${
                      assessmentResult
                        ? assessmentResult.technicalScore
                        : technicalAverage
                    }%`,
                  }}
                ></div>
              </div>

              <small>
                Technical skill assessment
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>
                  Professional
                </h3>

                <span>
                  {assessmentResult
                    ? `${assessmentResult.professionalScore}%`
                    : "—"}
                </span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{
                    width: `${
                      assessmentResult
                        ? assessmentResult.professionalScore
                        : professionalAverage
                    }%`,
                  }}
                ></div>
              </div>

              <small>
                Professional skill assessment
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>
                  Aptitude
                </h3>

                <span>
                  {assessmentResult
                    ? `${assessmentResult.aptitudeScore}%`
                    : "—"}
                </span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{
                    width: `${
                      assessmentResult
                        ? assessmentResult.aptitudeScore
                        : 0
                    }%`,
                  }}
                ></div>
              </div>

              <small>
                Logical and quantitative reasoning
              </small>

            </div>

          </div>

        </section>


        {/* ================= ASSESSMENT CTA ================= */}

        <section className="student-section">

          <div className="student-assessment-card">

            <div>

              <p className="student-label">
                KEEP YOUR PROFILE CURRENT
              </p>

              <h2>
                {assessmentResult
                  ? "Retake your assessment when your skills grow."
                  : "Complete your skill assessment."}
              </h2>

              <p>
                Your assessment results influence
                your SkillBridge profile, skill-gap
                insights and opportunity matching.
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/student/skill-assessment"
                )
              }
            >
              {assessmentResult
                ? "Retake Assessment →"
                : "Start Assessment →"}
            </button>

          </div>

        </section>

      </main>
    </div>
  );
}

export default Skills;