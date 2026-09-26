import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

const API_BASE = "http://localhost:5000/api";

function InternshipWorkspace() {
  const navigate = useNavigate();

  const [internships, setInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] =
    useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [progress, setProgress] = useState(0);
  const [studentNotes, setStudentNotes] = useState("");

  const [milestoneForm, setMilestoneForm] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const fetchInternships = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("You are not logged in.");
      }

      const response = await fetch(
        `${API_BASE}/internships/my`,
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
            "Failed to load internships."
        );
      }

      const records = data.internships || [];

      setInternships(records);

      if (records.length > 0) {
        selectInternship(records[0]);
      } else {
        setSelectedInternship(null);
      }
    } catch (err) {
      console.error(
        "Internship fetch error:",
        err
      );

      setError(
        err.message ||
          "Failed to load internships."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const selectInternship = (internship) => {
    setSelectedInternship(internship);

    setProgress(internship.progress || 0);

    setStudentNotes(
      internship.studentNotes || ""
    );
  };

  const selectedMilestones =
    selectedInternship?.milestones || [];

  const completedMilestones =
    useMemo(() => {
      return selectedMilestones.filter(
        (milestone) =>
          milestone.status === "Completed"
      ).length;
    }, [selectedMilestones]);

  const milestonePercentage =
    selectedMilestones.length > 0
      ? Math.round(
          (completedMilestones /
            selectedMilestones.length) *
            100
        )
      : 0;

  // ==========================================
  // UPDATE PROGRESS
  // ==========================================

  const handleProgressUpdate = async () => {
    if (!selectedInternship) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE}/internships/${selectedInternship._id}/progress`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            progress: Number(progress),
            studentNotes,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to update progress."
        );
      }

      const updated =
        data.internship;

      setSelectedInternship(updated);

      setInternships((current) =>
        current.map((item) =>
          item._id === updated._id
            ? updated
            : item
        )
      );

      setMessage(
        "Internship progress updated successfully."
      );
    } catch (err) {
      console.error(
        "Progress update error:",
        err
      );

      setError(
        err.message ||
          "Failed to update progress."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // ADD MILESTONE
  // ==========================================

  const handleAddMilestone = async (
    event
  ) => {
    event.preventDefault();

    if (!selectedInternship) {
      return;
    }

    if (!milestoneForm.title.trim()) {
      setError(
        "Milestone title is required."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE}/internships/${selectedInternship._id}/milestones`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            title:
              milestoneForm.title.trim(),

            description:
              milestoneForm.description.trim(),

            dueDate:
              milestoneForm.dueDate ||
              null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to add milestone."
        );
      }

      const updated =
        data.internship;

      setSelectedInternship(updated);

      setInternships((current) =>
        current.map((item) =>
          item._id === updated._id
            ? updated
            : item
        )
      );

      setMilestoneForm({
        title: "",
        description: "",
        dueDate: "",
      });

      setMessage(
        "Milestone added successfully."
      );
    } catch (err) {
      console.error(
        "Add milestone error:",
        err
      );

      setError(
        err.message ||
          "Failed to add milestone."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // UPDATE MILESTONE
  // ==========================================

  const updateMilestoneStatus = async (
    milestoneId,
    status
  ) => {
    if (!selectedInternship) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE}/internships/${selectedInternship._id}/milestones/${milestoneId}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to update milestone."
        );
      }

      const updated =
        data.internship;

      setSelectedInternship(updated);

      setInternships((current) =>
        current.map((item) =>
          item._id === updated._id
            ? updated
            : item
        )
      );

      setMessage(
        "Milestone updated successfully."
      );
    } catch (err) {
      console.error(
        "Milestone update error:",
        err
      );

      setError(
        err.message ||
          "Failed to update milestone."
      );
    } finally {
      setSaving(false);
    }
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
            <p className="student-label">
              INTERNSHIP WORKSPACE
            </p>

            <h2>
              Loading your internships...
            </h2>

            <p>
              SkillBridge is loading your
              selected internship records.
            </p>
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
              INTERNSHIP WORKSPACE
            </p>

            <h1>
              Manage your{" "}
              <span>internship journey.</span>
            </h1>

            <p className="student-header-description">
              Track progress, complete milestones
              and review mentor feedback from one
              place.
            </p>
          </div>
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

                <p>{error}</p>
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

        {message && (
          <section className="student-section">
            <div className="student-recommendation-banner">
              <div>
                <p className="student-label">
                  UPDATED
                </p>

                <p>{message}</p>
              </div>

              <button
                onClick={() =>
                  setMessage("")
                }
              >
                Close
              </button>
            </div>
          </section>
        )}

        {/* ========================================
            NO INTERNSHIPS
        ======================================== */}

        {internships.length === 0 ? (
          <section className="student-section">
            <div className="student-profile-recommendation">
              <div>
                <p className="student-label">
                  NO ACTIVE INTERNSHIPS
                </p>

                <h2>
                  Your internship workspace
                  is empty.
                </h2>

                <p>
                  Once an industry or academic
                  opportunity selects your
                  application, your internship
                  workspace will appear here.
                </p>
              </div>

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
          </section>
        ) : (
          <>
            {/* ========================================
                INTERNSHIP LIST
            ======================================== */}

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <p className="student-label">
                    MY INTERNSHIPS
                  </p>

                  <h2>
                    Selected opportunities
                  </h2>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(280px,1fr))",
                  gap: "16px",
                }}
              >
                {internships.map(
                  (internship) => (
                    <button
                      key={
                        internship._id
                      }
                      onClick={() =>
                        selectInternship(
                          internship
                        )
                      }
                      style={{
                        textAlign:
                          "left",
                        padding:
                          "20px",
                        borderRadius:
                          "16px",
                        border:
                          selectedInternship?._id ===
                          internship._id
                            ? "1px solid rgba(242,179,154,0.55)"
                            : "1px solid rgba(255,255,255,0.1)",
                        background:
                          selectedInternship?._id ===
                          internship._id
                            ? "rgba(242,179,154,0.08)"
                            : "rgba(255,255,255,0.04)",
                        color: "#fff",
                        cursor:
                          "pointer",
                      }}
                    >
                      <span
                        style={{
                          fontSize:
                            "11px",
                          letterSpacing:
                            "0.12em",
                          textTransform:
                            "uppercase",
                          opacity:
                            0.6,
                        }}
                      >
                        {
                          internship.status
                        }
                      </span>

                      <h3
                        style={{
                          marginTop:
                            "10px",
                        }}
                      >
                        {
                          internship
                            .opportunity
                            ?.title ||
                          "Internship"
                        }
                      </h3>

                      <p
                        style={{
                          margin:
                            "6px 0",
                        }}
                      >
                        {
                          internship
                            .opportunity
                            ?.organization ||
                          "Organization"
                        }
                      </p>

                      <strong>
                        {
                          internship.progress ||
                          0
                        }%
                      </strong>{" "}
                      complete
                    </button>
                  )
                )}
              </div>
            </section>

            {/* ========================================
                SELECTED INTERNSHIP
            ======================================== */}

            {selectedInternship && (
              <>
                <section className="student-section">
                  <div className="student-learning-summary">

                    <div>
                      <p className="student-label">
                        CURRENT INTERNSHIP
                      </p>

                      <h2>
                        {
                          selectedInternship
                            .opportunity
                            ?.title ||
                          "Internship"
                        }
                      </h2>

                      <p>
                        {
                          selectedInternship
                            .opportunity
                            ?.organization ||
                          "Organization"
                        }
                      </p>

                      <div className="student-tags">
                        {selectedInternship
                          .opportunity
                          ?.type && (
                          <span>
                            {
                              selectedInternship
                                .opportunity
                                .type
                            }
                          </span>
                        )}

                        {selectedInternship
                          .opportunity
                          ?.mode && (
                          <span>
                            {
                              selectedInternship
                                .opportunity
                                .mode
                            }
                          </span>
                        )}

                        {selectedInternship
                          .opportunity
                          ?.location && (
                          <span>
                            {
                              selectedInternship
                                .opportunity
                                .location
                            }
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="student-learning-progress">
                      <strong>
                        {
                          selectedInternship.progress ||
                          0
                        }%
                      </strong>

                      <span>
                        Internship Progress
                      </span>

                      <div className="student-progress">
                        <div
                          className="student-progress-fill"
                          style={{
                            width: `${
                              selectedInternship.progress ||
                              0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                  </div>
                </section>

                {/* ========================================
                    PROGRESS UPDATE
                ======================================== */}

                <section className="student-section">
                  <div className="student-section-heading">
                    <div>
                      <p className="student-label">
                        PROGRESS
                      </p>

                      <h2>
                        Update your internship progress
                      </h2>
                    </div>
                  </div>

                  <div
                    style={{
                      padding:
                        "24px",
                      borderRadius:
                        "18px",
                      background:
                        "rgba(255,255,255,0.04)",
                      border:
                        "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <label
                      style={{
                        display:
                          "block",
                        marginBottom:
                          "10px",
                        fontWeight:
                          700,
                      }}
                    >
                      Progress:{" "}
                      {progress}%
                    </label>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={(event) =>
                        setProgress(
                          event.target.value
                        )
                      }
                      style={{
                        width:
                          "100%",
                      }}
                      disabled={
                        selectedInternship.status ===
                          "Completed" ||
                        saving
                      }
                    />

                    <label
                      style={{
                        display:
                          "block",
                        marginTop:
                          "20px",
                        marginBottom:
                          "10px",
                        fontWeight:
                          700,
                      }}
                    >
                      Internship Notes
                    </label>

                    <textarea
                      value={
                        studentNotes
                      }
                      onChange={(event) =>
                        setStudentNotes(
                          event.target
                            .value
                        )
                      }
                      placeholder="Add an update about your internship..."
                      rows="4"
                      style={{
                        width:
                          "100%",
                        boxSizing:
                          "border-box",
                        padding:
                          "12px",
                        borderRadius:
                          "10px",
                        border:
                          "1px solid rgba(255,255,255,0.12)",
                        background:
                          "#171014",
                        color:
                          "#fff",
                      }}
                      disabled={
                        selectedInternship.status ===
                          "Completed" ||
                        saving
                      }
                    />

                    <button
                      className="student-primary-button"
                      style={{
                        marginTop:
                          "18px",
                      }}
                      onClick={
                        handleProgressUpdate
                      }
                      disabled={
                        saving ||
                        selectedInternship.status ===
                          "Completed"
                      }
                    >
                      {saving
                        ? "Saving..."
                        : "Save Progress"}
                    </button>
                  </div>
                </section>

                {/* ========================================
                    MILESTONES
                ======================================== */}

                <section className="student-section">
                  <div className="student-section-heading">
                    <div>
                      <p className="student-label">
                        MILESTONES
                      </p>

                      <h2>
                        Internship milestones
                      </h2>

                      <p>
                        {
                          completedMilestones
                        }{" "}
                        of{" "}
                        {
                          selectedMilestones.length
                        }{" "}
                        completed
                        {selectedMilestones.length >
                          0 &&
                          ` • ${milestonePercentage}%`}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display:
                        "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit,minmax(280px,1fr))",
                      gap:
                        "16px",
                    }}
                  >
                    {selectedMilestones.map(
                      (milestone) => (
                        <div
                          key={
                            milestone._id
                          }
                          className="student-recommendation-card"
                        >
                          <span>
                            {
                              milestone.status
                            }
                          </span>

                          <h3>
                            {
                              milestone.title
                            }
                          </h3>

                          <p>
                            {
                              milestone.description
                            }
                          </p>

                          {milestone.dueDate && (
                            <small>
                              Due:{" "}
                              {new Date(
                                milestone.dueDate
                              ).toLocaleDateString(
                                "en-IN"
                              )}
                            </small>
                          )}

                          <div
                            style={{
                              display:
                                "flex",
                              gap:
                                "10px",
                              flexWrap:
                                "wrap",
                              marginTop:
                                "16px",
                            }}
                          >
                            {milestone.status !==
                              "Completed" && (
                              <button
                                className="student-action"
                                onClick={() =>
                                  updateMilestoneStatus(
                                    milestone._id,
                                    milestone.status ===
                                      "Pending"
                                      ? "In Progress"
                                      : "Completed"
                                  )
                                }
                                disabled={
                                  saving
                                }
                              >
                                {milestone.status ===
                                "Pending"
                                  ? "Start"
                                  : "Complete"}
                              </button>
                            )}

                            {milestone.status ===
                              "Completed" && (
                              <span
                                style={{
                                  opacity:
                                    0.7,
                                }}
                              >
                                ✓ Completed
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    )}

                    {selectedMilestones.length ===
                      0 && (
                      <div className="student-portfolio-about">
                        <p>
                          No milestones have
                          been added yet.
                        </p>
                      </div>
                    )}
                  </div>
                </section>

                {/* ========================================
                    ADD MILESTONE
                ======================================== */}

                <section className="student-section">
                  <div className="student-section-heading">
                    <div>
                      <p className="student-label">
                        ADD MILESTONE
                      </p>

                      <h2>
                        Plan your next deliverable
                      </h2>
                    </div>
                  </div>

                  <form
                    onSubmit={
                      handleAddMilestone
                    }
                    style={{
                      padding:
                        "24px",
                      borderRadius:
                        "18px",
                      background:
                        "rgba(255,255,255,0.04)",
                      border:
                        "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <input
                      value={
                        milestoneForm.title
                      }
                      onChange={(event) =>
                        setMilestoneForm(
                          (current) => ({
                            ...current,
                            title:
                              event
                                .target
                                .value,
                          })
                        )
                      }
                      placeholder="Milestone title"
                      style={
                        formInputStyle
                      }
                    />

                    <textarea
                      value={
                        milestoneForm.description
                      }
                      onChange={(event) =>
                        setMilestoneForm(
                          (current) => ({
                            ...current,
                            description:
                              event
                                .target
                                .value,
                          })
                        )
                      }
                      placeholder="Description"
                      rows="4"
                      style={{
                        ...formInputStyle,
                        marginTop:
                          "12px",
                      }}
                    />

                    <input
                      type="date"
                      value={
                        milestoneForm.dueDate
                      }
                      onChange={(event) =>
                        setMilestoneForm(
                          (current) => ({
                            ...current,
                            dueDate:
                              event
                                .target
                                .value,
                          })
                        )
                      }
                      style={{
                        ...formInputStyle,
                        marginTop:
                          "12px",
                      }}
                    />

                    <button
                      type="submit"
                      className="student-primary-button"
                      style={{
                        marginTop:
                          "16px",
                      }}
                      disabled={
                        saving
                      }
                    >
                      {saving
                        ? "Saving..."
                        : "Add Milestone"}
                    </button>
                  </form>
                </section>

                {/* ========================================
                    MENTOR
                ======================================== */}

                <section className="student-section">
                  <div className="student-profile-recommendation">
                    <div>
                      <p className="student-label">
                        MENTOR
                      </p>

                      <h2>
                        {selectedInternship
                          .mentor
                          ? selectedInternship
                              .mentor
                              .name
                          : "Mentor not assigned yet"}
                      </h2>

                      <p>
                        {selectedInternship
                          .mentor
                          ? "Your assigned internship mentor."
                          : "Your industry or academic coordinator can assign a mentor."}
                      </p>
                    </div>
                  </div>
                </section>

                {/* ========================================
                    FEEDBACK
                ======================================== */}

                <section className="student-section">
                  <div className="student-section-heading">
                    <div>
                      <p className="student-label">
                        MENTOR FEEDBACK
                      </p>

                      <h2>
                        Feedback on your internship
                      </h2>
                    </div>
                  </div>

                  {selectedInternship
                    .mentorFeedback
                    ?.submittedAt ? (
                    <div className="student-recommendation-card">

                      <span>
                        RATING{" "}
                        {
                          selectedInternship
                            .mentorFeedback
                            .rating
                        }{" "}
                        / 5
                      </span>

                      <h3>
                        Mentor Review
                      </h3>

                      <p>
                        {
                          selectedInternship
                            .mentorFeedback
                            .comments
                        }
                      </p>

                      {selectedInternship
                        .mentorFeedback
                        .strengths && (
                        <p>
                          <strong>
                            Strengths:
                          </strong>{" "}
                          {
                            selectedInternship
                              .mentorFeedback
                              .strengths
                          }
                        </p>
                      )}

                      {selectedInternship
                        .mentorFeedback
                        .improvementAreas && (
                        <p>
                          <strong>
                            Improvement areas:
                          </strong>{" "}
                          {
                            selectedInternship
                              .mentorFeedback
                              .improvementAreas
                          }
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="student-portfolio-about">
                      <p>
                        Mentor feedback has not
                        been submitted yet.
                      </p>
                    </div>
                  )}
                </section>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

const formInputStyle = {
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

export default InternshipWorkspace;