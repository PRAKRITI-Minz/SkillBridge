import { useEffect, useMemo, useState } from "react";
import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .trim();

function LearningRoadmap() {
  const [programs, setPrograms] = useState([]);
  const [enrolledPrograms, setEnrolledPrograms] =
    useState([]);

  const [studentSkills, setStudentSkills] =
    useState([]);

  const [skillGaps, setSkillGaps] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [enrollingId, setEnrollingId] =
    useState(null);

  const [message, setMessage] =
    useState("");

  useEffect(() => {
    const fetchLearningData =
      async () => {
        try {
          setLoading(true);
          setError("");

          const token =
            localStorage.getItem(
              "token"
            );

          const [
            programsResponse,
            enrolledResponse,
            profileResponse,
          ] = await Promise.all([
            fetch(
              "http://localhost:5000/api/learning-programs",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),

            fetch(
              "http://localhost:5000/api/learning-programs/student/my",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),

            fetch(
              "http://localhost:5000/api/users/me",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),
          ]);

          const programsData =
            await programsResponse.json();

          const enrolledData =
            await enrolledResponse.json();

          const profileData =
            await profileResponse.json();

          if (!programsResponse.ok) {
            throw new Error(
              programsData.message ||
                "Failed to load learning programs."
            );
          }

          if (!profileResponse.ok) {
            throw new Error(
              profileData.message ||
                "Failed to load student profile."
            );
          }

          setPrograms(
            programsData.programs || []
          );

          setEnrolledPrograms(
            enrolledResponse.ok
              ? enrolledData.programs || []
              : []
          );

          setStudentSkills(
            (profileData.user?.skills || []).map(
              (skill) => skill.name
            )
          );

          setSkillGaps(
            profileData.user?.skillGaps || []
          );
        } catch (err) {
          console.error(
            "Learning page error:",
            err
          );

          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

    fetchLearningData();
  }, []);

  const enrolledIds = useMemo(
    () =>
      new Set(
        enrolledPrograms.map(
          (program) =>
            String(program._id)
        )
      ),
    [enrolledPrograms]
  );

  const recommendedPrograms =
    useMemo(() => {
      const studentSkillSet =
        new Set(
          studentSkills.map(normalize)
        );

      const gapSet =
        new Set(
          skillGaps.map(normalize)
        );

      const scoredPrograms =
        programs.map((program) => {
          const programSkills =
            (program.skills || []).map(
              normalize
            );

          let score = 0;

          programSkills.forEach(
            (skill) => {
              if (gapSet.has(skill)) {
                score += 3;
              }

              if (
                studentSkillSet.has(skill)
              ) {
                score += 1;
              }
            }
          );

          return {
            ...program,
            relevanceScore: score,
          };
        });

      return scoredPrograms
        .sort(
          (a, b) =>
            b.relevanceScore -
            a.relevanceScore
        )
        .slice(0, 6);
    }, [
      programs,
      studentSkills,
      skillGaps,
    ]);

  const continueLearning =
    enrolledPrograms.find(
      (program) =>
        program.enrollmentStatus ===
          "Enrolled" &&
        Number(program.progress) > 0
    ) ||
    enrolledPrograms[0] ||
    null;

  const handleEnroll = async (
    programId
  ) => {
    try {
      setEnrollingId(programId);
      setMessage("");
      setError("");

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await fetch(
          `http://localhost:5000/api/learning-programs/${programId}/enroll`,
          {
            method: "POST",

            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to enroll."
        );
      }

      setMessage(
        "Successfully enrolled in the learning program."
      );

      const enrolledResponse =
        await fetch(
          "http://localhost:5000/api/learning-programs/student/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      const enrolledData =
        await enrolledResponse.json();

      if (enrolledResponse.ok) {
        setEnrolledPrograms(
          enrolledData.programs || []
        );
      }
    } catch (err) {
      console.error(
        "Enrollment error:",
        err
      );

      setError(err.message);
    } finally {
      setEnrollingId(null);
    }
  };

  const getProgramLabel = (
    category
  ) => {
    switch (category) {
      case "Certification":
        return "CERTIFICATION";

      case "Workshop":
        return "WORKSHOP";

      case "Mentorship":
        return "MENTORSHIP";

      default:
        return "TRAINING";
    }
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-question-card">
              <h2>
                Loading your learning path...
              </h2>

              <p>
                SkillBridge is finding
                industry-relevant learning
                programs for your profile.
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
              LEARNING ROADMAP
            </p>

            <h1>
              Learn what the{" "}
              <span>industry needs.</span>
            </h1>

            <p className="student-header-description">
              Discover training, certifications,
              workshops and mentorship programs
              based on your current profile and
              identified skill gaps.
            </p>
          </div>

        </header>


        {/* ================= MESSAGES ================= */}

        {message && (
          <section className="student-section">

            <div className="student-assessment-note">

              <span>✓</span>

              <p>
                {message}
              </p>

            </div>

          </section>
        )}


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


        {/* ================= ROADMAP SUMMARY ================= */}

        <section className="student-section">

          <div className="student-learning-summary">

            <div>

              <p className="student-label">
                PERSONALIZED FOR YOU
              </p>

              <h2>
                Build the skills your
                opportunities require.
              </h2>

              <p>
                SkillBridge gives higher priority
                to programs that develop skills
                identified in your profile as gaps.
              </p>

              {skillGaps.length > 0 && (
                <div className="student-tags">

                  {skillGaps
                    .slice(0, 6)
                    .map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}

                </div>
              )}

            </div>


            <div className="student-learning-progress">

              <strong>
                {enrolledPrograms.length}
              </strong>

              <span>
                Programs Enrolled
              </span>

              <div className="student-progress">

                <div
                  className="student-progress-fill"
                  style={{
                    width: `${Math.min(
                      enrolledPrograms.length *
                        20,
                      100
                    )}%`,
                  }}
                ></div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= CONTINUE LEARNING ================= */}

        {continueLearning && (
          <section className="student-section">

            <div className="student-section-heading">

              <div>

                <p className="student-label">
                  CONTINUE LEARNING
                </p>

                <h2>
                  Pick up where you left off
                </h2>

              </div>

            </div>


            <div className="student-current-learning">

              <div className="student-learning-icon">
                ◈
              </div>


              <div className="student-learning-info">

                <span className="student-learning-status">
                  {getProgramLabel(
                    continueLearning.category
                  )}
                </span>

                <h3>
                  {continueLearning.title}
                </h3>

                <p>
                  {continueLearning.description}
                </p>


                <div className="student-learning-meta">

                  <span>
                    {continueLearning.level}
                  </span>

                  <span>
                    {continueLearning.duration ||
                      "Flexible duration"}
                  </span>

                  <span>
                    {continueLearning.organization}
                  </span>

                </div>


                <div className="student-progress">

                  <div
                    className="student-progress-fill"
                    style={{
                      width: `${Math.min(
                        Number(
                          continueLearning.progress
                        ) || 0,
                        100
                      )}%`,
                    }}
                  ></div>

                </div>


                <small>
                  {continueLearning.progress || 0}%
                  completed
                </small>

              </div>

            </div>

          </section>
        )}


        {/* ================= RECOMMENDED PROGRAMS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>

              <p className="student-label">
                RECOMMENDED LEARNING
              </p>

              <h2>
                Programs selected for your skill gaps
              </h2>

            </div>

          </div>


          {recommendedPrograms.length === 0 ? (
            <div className="student-assessment-note">

              <span>◆</span>

              <p>
                No learning programs are currently
                available. Ask an industry partner
                to publish a training, workshop or
                certification program.
              </p>

            </div>
          ) : (
            <div className="student-course-grid">

              {recommendedPrograms.map(
                (program) => {

                  const isEnrolled =
                    enrolledIds.has(
                      String(program._id)
                    );

                  const matchingGaps =
                    (program.skills || []).filter(
                      (skill) =>
                        new Set(
                          skillGaps.map(
                            normalize
                          )
                        ).has(
                          normalize(skill)
                        )
                    );

                  const priority =
                    matchingGaps.length > 0
                      ? "HIGH PRIORITY"
                      : "RELEVANT";

                  return (
                    <div
                      className="student-course-card"
                      key={program._id}
                    >

                      <div className="student-card-icon">
                        ◈
                      </div>

                      <span className="student-course-level">
                        {priority}
                      </span>

                      <h3>
                        {program.title}
                      </h3>

                      <p>
                        {program.description}
                      </p>


                      <div className="student-learning-meta">

                        <span>
                          {program.organization}
                        </span>

                        <span>
                          {program.level}
                        </span>

                        <span>
                          {program.duration ||
                            "Flexible"}
                        </span>

                      </div>


                      {program.skills?.length >
                        0 && (
                        <div className="student-tags">

                          {program.skills
                            .slice(0, 4)
                            .map(
                              (skill) => (
                                <span
                                  key={skill}
                                >
                                  {skill}
                                </span>
                              )
                            )}

                        </div>
                      )}


                      {matchingGaps.length >
                        0 && (
                        <small>
                          Helps develop:{" "}
                          {matchingGaps.join(
                            ", "
                          )}
                        </small>
                      )}


                      <button
                        type="button"
                        disabled={
                          isEnrolled ||
                          enrollingId ===
                            program._id
                        }
                        onClick={() =>
                          handleEnroll(
                            program._id
                          )
                        }
                      >
                        {enrollingId ===
                        program._id
                          ? "Enrolling..."
                          : isEnrolled
                          ? "✓ Enrolled"
                          : "Enroll Now →"}
                      </button>

                    </div>
                  );
                }
              )}

            </div>
          )}

        </section>


        {/* ================= MY ENROLLMENTS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>

              <p className="student-label">
                MY LEARNING
              </p>

              <h2>
                Enrolled programs
              </h2>

            </div>

          </div>


          {enrolledPrograms.length === 0 ? (
            <div className="student-assessment-note">

              <span>◆</span>

              <p>
                You have not enrolled in any
                learning programs yet.
              </p>

            </div>
          ) : (
            <div className="student-course-grid">

              {enrolledPrograms.map(
                (program) => (
                  <div
                    className="student-course-card"
                    key={program._id}
                  >

                    <div className="student-card-icon">
                      ✓
                    </div>

                    <span className="student-course-level">
                      {program.enrollmentStatus}
                    </span>

                    <h3>
                      {program.title}
                    </h3>

                    <p>
                      {program.organization}
                    </p>

                    <div className="student-progress">

                      <div
                        className="student-progress-fill"
                        style={{
                          width: `${Math.min(
                            Number(
                              program.progress
                            ) || 0,
                            100
                          )}%`,
                        }}
                      ></div>

                    </div>

                    <small>
                      {program.progress || 0}%
                      completed
                    </small>

                  </div>
                )
              )}

            </div>
          )}

        </section>


        {/* ================= CERTIFICATION INFO ================= */}

        <section className="student-section">

          <div className="student-certification-banner">

            <div>

              <p className="student-label">
                LEARNING OUTCOMES
              </p>

              <h2>
                Build skills. Earn credentials.
              </h2>

              <p>
                Industry programs can include
                certifications, practical workshops
                and mentorship opportunities that
                strengthen your SkillBridge profile.
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default LearningRoadmap;