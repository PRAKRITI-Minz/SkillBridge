import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const QUESTIONS = [
  {
    id: "react",
    category: "Technical Skills",
    type: "skill",
    skill: "React",
    question: "How would you rate your experience with React?",
    description:
      "Choose the option that best represents your current practical knowledge.",
  },
  {
    id: "javascript",
    category: "Technical Skills",
    type: "skill",
    skill: "JavaScript",
    question: "How would you rate your experience with JavaScript?",
    description:
      "Consider your ability to write, debug and structure JavaScript applications.",
  },
  {
    id: "cpp",
    category: "Technical Skills",
    type: "skill",
    skill: "C++",
    question: "How would you rate your experience with C++?",
    description:
      "Consider your programming fundamentals, problem solving and implementation ability.",
  },
  {
    id: "sql",
    category: "Technical Skills",
    type: "skill",
    skill: "SQL",
    question: "How comfortable are you with SQL and databases?",
    description:
      "Consider your ability to write queries and work with relational databases.",
  },
  {
    id: "git",
    category: "Technical Skills",
    type: "skill",
    skill: "Git",
    question: "How comfortable are you with Git and version control?",
    description:
      "Consider your ability to use branches, commits, merges and collaborative workflows.",
  },
  {
    id: "communication",
    category: "Professional Skills",
    type: "skill",
    skill: "Communication",
    question: "How would you rate your communication skills?",
    description:
      "Think about explaining ideas clearly, asking questions and communicating in professional settings.",
  },
  {
    id: "teamwork",
    category: "Professional Skills",
    type: "skill",
    skill: "Teamwork",
    question: "How would you rate your teamwork skills?",
    description:
      "Consider how effectively you collaborate, share responsibility and handle team tasks.",
  },
  {
    id: "problem-solving",
    category: "Professional Skills",
    type: "skill",
    skill: "Problem Solving",
    question: "How would you rate your problem-solving ability?",
    description:
      "Consider how confidently you break down unfamiliar problems and develop solutions.",
  },
  {
    id: "aptitude-1",
    category: "Aptitude",
    type: "aptitude",
    question:
      "A product is discounted by 20% and then increased by 20%. What is the net change from the original price?",
    description: "Select the correct answer.",
    options: [
      { label: "No change", value: "0" },
      { label: "4% decrease", value: "1" },
      { label: "4% increase", value: "2" },
      { label: "8% decrease", value: "3" },
    ],
    correctAnswer: "1",
  },
  {
    id: "aptitude-2",
    category: "Aptitude",
    type: "aptitude",
    question:
      "If 5 developers complete 5 modules in 5 days, how many days would 1 developer need to complete 1 module at the same rate?",
    description: "Select the correct answer.",
    options: [
      { label: "1 day", value: "1" },
      { label: "5 days", value: "2" },
      { label: "25 days", value: "3" },
      { label: "10 days", value: "4" },
    ],
    correctAnswer: "1",
  },
];

const LEVEL_OPTIONS = [
  {
    value: "Beginner",
    score: 25,
    description:
      "I understand the basics and have limited practical experience.",
  },
  {
    value: "Intermediate",
    score: 50,
    description:
      "I can work with the skill and build or solve common problems independently.",
  },
  {
    value: "Advanced",
    score: 75,
    description:
      "I can handle complex tasks and use the skill confidently.",
  },
  {
    value: "Expert",
    score: 100,
    description:
      "I have extensive practical experience and can guide others.",
  },
];

const getLevelScore = (level) => {
  const option = LEVEL_OPTIONS.find((item) => item.value === level);
  return option ? option.score : 0;
};

function SkillAssessment() {
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [result, setResult] = useState(null);

  const currentQuestion = QUESTIONS[currentIndex];

  const selectedAnswer = answers[currentQuestion.id];

  const progressPercentage = Math.round(
    ((currentIndex + 1) / QUESTIONS.length) * 100
  );

  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  useEffect(() => {
    const loadPreviousAssessment = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/assessments/latest",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok && data.assessment) {
          const savedAnswers = {};

          data.assessment.answers.forEach((answer) => {
            savedAnswers[answer.questionId] = answer.answer;
          });

          setAnswers(savedAnswers);
        }
      } catch (err) {
        console.error("Assessment loading error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPreviousAssessment();
  }, []);

  const technicalAnswers = useMemo(
    () =>
      QUESTIONS.filter(
        (question) =>
          question.type === "skill" &&
          question.category === "Technical Skills"
      ),
    []
  );

  const professionalAnswers = useMemo(
    () =>
      QUESTIONS.filter(
        (question) =>
          question.type === "skill" &&
          question.category === "Professional Skills"
      ),
    []
  );

  const handleSkillAnswer = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: value,
    }));

    setError("");
  };

  const handleAptitudeAnswer = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: value,
    }));

    setError("");
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      setError("Please select an answer before continuing.");
      return;
    }

    if (!isLastQuestion) {
      setCurrentIndex((previous) => previous + 1);
      return;
    }

    handleSubmit();
  };

  const handlePrevious = () => {
    setError("");

    if (currentIndex > 0) {
      setCurrentIndex((previous) => previous - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError("");

      const token = localStorage.getItem("token");

      const formattedAnswers = QUESTIONS.map((question) => ({
        questionId: question.id,
        category: question.category,
        type: question.type,
        skill: question.skill || "",
        answer: answers[question.id] || "",
        score:
          question.type === "skill"
            ? getLevelScore(answers[question.id])
            : answers[question.id] === question.correctAnswer
            ? 100
            : 0,
      }));

      const response = await fetch(
        "http://localhost:5000/api/assessments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            answers: formattedAnswers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit assessment."
        );
      }

      setResult(data.result);
      setCompleted(true);
    } catch (err) {
      console.error("Assessment submission error:", err);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <section className="student-section">
            <div className="student-question-card">
              <h2>Loading your assessment...</h2>
              <p>
                SkillBridge is preparing your personalized assessment.
              </p>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (completed && result) {
    return (
      <div className="student-dashboard">
        <StudentSidebar />

        <main className="student-main">
          <header className="student-header">
            <div>
              <p className="student-eyebrow">
                ASSESSMENT COMPLETE
              </p>

              <h1>
                Your skill profile is <span>ready.</span>
              </h1>

              <p className="student-header-description">
                SkillBridge has analyzed your technical skills,
                professional skills and aptitude performance.
              </p>
            </div>
          </header>

          <section className="student-section">
            <div className="student-assessment-intro">
              <div className="student-assessment-icon">
                ✓
              </div>

              <div>
                <p className="student-label">
                  ASSESSMENT RESULT
                </p>

                <h2>
                  Overall Assessment Score:{" "}
                  {result.overallScore}%
                </h2>

                <p>
                  Your assessment has been saved to your profile and
                  your updated skills will be used for opportunity
                  matching and learning recommendations.
                </p>
              </div>
            </div>
          </section>

          <section className="student-section">
            <div className="student-section-heading">
              <div>
                <p className="student-label">
                  TECHNICAL SKILLS
                </p>

                <h2>
                  Your technical profile
                </h2>
              </div>
            </div>

            <div className="student-assessment-grid">
              {result.technicalSkills?.map((skill) => (
                <div
                  className="student-assessment-area"
                  key={skill.name}
                >
                  <span>{skill.score}%</span>

                  <h3>{skill.name}</h3>

                  <p>{skill.level}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="student-section">
            <div className="student-section-heading">
              <div>
                <p className="student-label">
                  PROFESSIONAL SKILLS
                </p>

                <h2>
                  Workplace strengths
                </h2>
              </div>
            </div>

            <div className="student-assessment-grid">
              {result.professionalSkills?.map((skill) => (
                <div
                  className="student-assessment-area"
                  key={skill.name}
                >
                  <span>{skill.score}%</span>

                  <h3>{skill.name}</h3>

                  <p>{skill.level}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="student-section">
            <div className="student-section-heading">
              <div>
                <p className="student-label">
                  SKILL INSIGHTS
                </p>

                <h2>
                  Strengths and areas to improve
                </h2>
              </div>
            </div>

            <div className="student-assessment-grid">
              <div className="student-assessment-area">
                <span>✓</span>

                <h3>
                  Strengths
                </h3>

                {result.strengths?.length > 0 ? (
                  result.strengths.map((skill) => (
                    <p key={skill}>
                      {skill}
                    </p>
                  ))
                ) : (
                  <p>
                    Keep building your skills through practice.
                  </p>
                )}
              </div>

              <div className="student-assessment-area">
                <span>→</span>

                <h3>
                  Skill Gaps
                </h3>

                {result.gaps?.length > 0 ? (
                  result.gaps.map((skill) => (
                    <p key={skill}>
                      {skill}
                    </p>
                  ))
                ) : (
                  <p>
                    No major skill gaps identified in this assessment.
                  </p>
                )}
              </div>

              <div className="student-assessment-area">
                <span>{result.aptitudeScore}%</span>

                <h3>
                  Aptitude
                </h3>

                <p>
                  Logical and quantitative assessment performance.
                </p>
              </div>
            </div>
          </section>

          <section className="student-section">
            <div className="student-assessment-note">
              <span>◆</span>

              <p>
                Your updated profile will now contribute to
                SkillBridge opportunity matching and learning-gap
                recommendations.
              </p>
            </div>
          </section>

          <section className="student-section">
            <div className="student-assessment-actions">
              <button
                className="student-assessment-back"
                type="button"
                onClick={() => navigate("/student/skills")}
              >
                View Skills
              </button>

              <button
                className="student-assessment-next"
                type="button"
                onClick={() =>
                  navigate("/student/opportunities")
                }
              >
                View Opportunities →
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
        <header className="student-header">
          <div>
            <p className="student-eyebrow">
              SKILL ASSESSMENT
            </p>

            <h1>
              Discover your <span>strengths.</span>
            </h1>

            <p className="student-header-description">
              Complete your assessment to understand your current
              skills, identify gaps and improve your industry readiness.
            </p>
          </div>
        </header>

        <section className="student-section">
          <div className="student-assessment-intro">
            <div className="student-assessment-icon">
              ◈
            </div>

            <div>
              <p className="student-label">
                PERSONALIZED ASSESSMENT
              </p>

              <h2>
                Let's understand your skill level
              </h2>

              <p>
                Answer the following questions based on your current
                knowledge and experience. Your responses will be used
                to build your SkillBridge profile and identify areas
                for improvement.
              </p>
            </div>
          </div>
        </section>

        <section className="student-section">
          <div className="student-assessment-progress">
            <div>
              <span>
                ASSESSMENT PROGRESS
              </span>

              <strong>
                Question {currentIndex + 1} of{" "}
                {QUESTIONS.length}
              </strong>
            </div>

            <div className="student-assessment-progress-bar">
              <div
                style={{
                  width: `${progressPercentage}%`,
                }}
              ></div>
            </div>
          </div>
        </section>

        <section className="student-section">
          <div className="student-question-card">
            <span className="student-question-number">
              {currentQuestion.category.toUpperCase()}
            </span>

            <h2>
              {currentQuestion.question}
            </h2>

            <p>
              {currentQuestion.description}
            </p>

            {currentQuestion.type === "skill" ? (
              <div className="student-options">
                {LEVEL_OPTIONS.map((option) => (
                  <label
                    className="student-option"
                    key={option.value}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option.value}
                      checked={
                        selectedAnswer === option.value
                      }
                      onChange={() =>
                        handleSkillAnswer(option.value)
                      }
                    />

                    <div>
                      <strong>
                        {option.value}
                      </strong>

                      <span>
                        {option.description}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            ) : (
              <div className="student-options">
                {currentQuestion.options.map((option) => (
                  <label
                    className="student-option"
                    key={option.value}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option.value}
                      checked={
                        selectedAnswer === option.value
                      }
                      onChange={() =>
                        handleAptitudeAnswer(option.value)
                      }
                    />

                    <div>
                      <strong>
                        {option.label}
                      </strong>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {error && (
              <p
                style={{
                  marginTop: "16px",
                }}
              >
                {error}
              </p>
            )}

            <div className="student-assessment-actions">
              <button
                className="student-assessment-back"
                type="button"
                onClick={handlePrevious}
                disabled={currentIndex === 0 || submitting}
              >
                ← Previous
              </button>

              <button
                className="student-assessment-next"
                type="button"
                onClick={handleNext}
                disabled={submitting}
              >
                {submitting
                  ? "Submitting..."
                  : isLastQuestion
                  ? "Submit Assessment →"
                  : "Next Question →"}
              </button>
            </div>
          </div>
        </section>

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <p className="student-label">
                ASSESSMENT AREAS
              </p>

              <h2>
                What we evaluate
              </h2>
            </div>
          </div>

          <div className="student-assessment-grid">
            <div className="student-assessment-area">
              <span>01</span>

              <h3>
                Technical Skills
              </h3>

              <p>
                Programming, web development, databases and
                version control.
              </p>
            </div>

            <div className="student-assessment-area">
              <span>02</span>

              <h3>
                Professional Skills
              </h3>

              <p>
                Communication, teamwork and problem-solving
                capabilities.
              </p>
            </div>

            <div className="student-assessment-area">
              <span>03</span>

              <h3>
                Aptitude
              </h3>

              <p>
                Logical and quantitative reasoning used in
                academic and industry environments.
              </p>
            </div>
          </div>
        </section>

        <section className="student-section">
          <div className="student-assessment-note">
            <span>◆</span>

            <p>
              Your assessment results will be used to generate
              personalized skill-gap insights, learning
              recommendations and opportunity matches.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SkillAssessment;