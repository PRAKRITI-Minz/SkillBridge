import { useEffect, useState } from "react";

import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

const API_BASE =
  "http://localhost:5000/api";

function InternshipManagement() {
  const [internships, setInternships] =
    useState([]);

  const [selectedInternship, setSelectedInternship] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [startForm, setStartForm] =
    useState({
      startDate: "",
      expectedEndDate: "",
    });

  const [feedbackForm, setFeedbackForm] =
    useState({
      rating: 5,
      comments: "",
      strengths: "",
      improvementAreas: "",
    });

  const fetchInternships = async () => {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await fetch(
          `${API_BASE}/internships/manage`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to load internships."
        );
      }

      const records =
        data.internships || [];

      setInternships(records);

      if (records.length > 0) {
        selectInternship(records[0]);
      }
    } catch (err) {
      console.error(
        "Industry internship error:",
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

  const selectInternship = (
    internship
  ) => {
    setSelectedInternship(
      internship
    );

    setFeedbackForm({
      rating:
        internship.mentorFeedback
          ?.rating || 5,

      comments:
        internship.mentorFeedback
          ?.comments || "",

      strengths:
        internship.mentorFeedback
          ?.strengths || "",

      improvementAreas:
        internship
          .mentorFeedback
          ?.improvementAreas || "",
    });
  };

  const refreshSelected = (
    updated
  ) => {
    setSelectedInternship(
      updated
    );

    setInternships((current) =>
      current.map((item) =>
        item._id === updated._id
          ? updated
          : item
      )
    );
  };

  // ==========================================
  // START INTERNSHIP
  // ==========================================

  const handleStart = async () => {
    if (!selectedInternship) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await fetch(
          `${API_BASE}/internships/${selectedInternship._id}/start`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              startDate:
                startForm.startDate ||
                undefined,

              expectedEndDate:
                startForm.expectedEndDate ||
                undefined,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to start internship."
        );
      }

      refreshSelected(
        data.internship
      );

      setMessage(
        "Internship started successfully."
      );
    } catch (err) {
      console.error(
        "Start internship error:",
        err
      );

      setError(
        err.message ||
          "Failed to start internship."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // ASSIGN SELF AS MENTOR
  // ==========================================

  const handleAssignSelf =
    async () => {
      if (!selectedInternship) {
        return;
      }

      try {
        setSaving(true);
        setError("");
        setMessage("");

        const token =
          localStorage.getItem(
            "token"
          );

        const storedUser =
          JSON.parse(
            localStorage.getItem(
              "user"
            ) || "{}"
          );

        const mentorId =
          storedUser._id ||
          storedUser.id;

        if (!mentorId) {
          throw new Error(
            "Current user ID is unavailable."
          );
        }

        const response =
          await fetch(
            `${API_BASE}/internships/${selectedInternship._id}/mentor`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                mentorId,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to assign mentor."
          );
        }

        refreshSelected(
          data.internship
        );

        setMessage(
          "You have been assigned as the internship mentor."
        );
      } catch (err) {
        console.error(
          "Assign mentor error:",
          err
        );

        setError(
          err.message ||
            "Failed to assign mentor."
        );
      } finally {
        setSaving(false);
      }
    };

  // ==========================================
  // SAVE FEEDBACK
  // ==========================================

  const handleFeedback =
    async (event) => {
      event.preventDefault();

      if (!selectedInternship) {
        return;
      }

      try {
        setSaving(true);
        setError("");
        setMessage("");

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `${API_BASE}/internships/${selectedInternship._id}/feedback`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                rating:
                  Number(
                    feedbackForm.rating
                  ),

                comments:
                  feedbackForm.comments.trim(),

                strengths:
                  feedbackForm.strengths.trim(),

                improvementAreas:
                  feedbackForm.improvementAreas.trim(),
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to save feedback."
          );
        }

        refreshSelected(
          data.internship
        );

        setMessage(
          "Mentor feedback saved successfully."
        );
      } catch (err) {
        console.error(
          "Feedback error:",
          err
        );

        setError(
          err.message ||
            "Failed to save feedback."
        );
      } finally {
        setSaving(false);
      }
    };

  // ==========================================
  // COMPLETE INTERNSHIP
  // ==========================================

  const handleComplete =
    async () => {
      if (!selectedInternship) {
        return;
      }

      const confirmed =
        window.confirm(
          "Mark this internship as completed?"
        );

      if (!confirmed) {
        return;
      }

      try {
        setSaving(true);
        setError("");
        setMessage("");

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `${API_BASE}/internships/${selectedInternship._id}/complete`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                completionNotes:
                  "Internship successfully completed.",
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to complete internship."
          );
        }

        refreshSelected(
          data.internship
        );

        setMessage(
          "Internship marked as completed."
        );
      } catch (err) {
        console.error(
          "Complete internship error:",
          err
        );

        setError(
          err.message ||
            "Failed to complete internship."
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
      <div className="industry-page">
        <IndustrySidebar />

        <main className="industry-main">
          <section className="industry-card">
            <p className="industry-card-label">
              INTERNSHIP MANAGEMENT
            </p>

            <h2>
              Loading internship records...
            </h2>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">

        {/* ========================================
            HEADER
        ======================================== */}

        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">
              INTERNSHIP MANAGEMENT
            </p>

            <h1>
              Manage internship{" "}
              <span>progress.</span>
            </h1>

            <p>
              Start internships, assign
              mentors, review progress and
              complete internship records.
            </p>
          </div>
        </header>

        {error && (
          <div
            className="industry-card"
            style={{
              marginBottom:
                "20px",
            }}
          >
            <strong>
              Error
            </strong>

            <p>
              {error}
            </p>
          </div>
        )}

        {message && (
          <div
            className="industry-card"
            style={{
              marginBottom:
                "20px",
            }}
          >
            <strong>
              Updated
            </strong>

            <p>
              {message}
            </p>
          </div>
        )}

        {/* ========================================
            INTERNSHIP LIST
        ======================================== */}

        <section className="industry-card">
          <div className="industry-card-header">

            <div>
              <p className="industry-card-label">
                SELECTED CANDIDATES
              </p>

              <h2>
                Internship records
              </h2>
            </div>

          </div>

          {internships.length ===
          0 ? (
            <p>
              No selected internship
              records are available yet.
            </p>
          ) : (
            <div
              style={{
                display:
                  "grid",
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
                        "rgba(255,255,255,0.04)",
                      color:
                        "#fff",
                      cursor:
                        "pointer",
                    }}
                  >
                    <span>
                      {
                        internship.status
                      }
                    </span>

                    <h3>
                      {
                        internship
                          .student
                          ?.name ||
                        "Student"
                      }
                    </h3>

                    <p>
                      {
                        internship
                          .opportunity
                          ?.title ||
                        "Internship"
                      }
                    </p>

                    <strong>
                      {
                        internship.progress ||
                        0
                      }%
                    </strong>{" "}
                    progress
                  </button>
                )
              )}
            </div>
          )}
        </section>

        {/* ========================================
            SELECTED INTERNSHIP
        ======================================== */}

        {selectedInternship && (
          <>
            <section
              className="industry-grid"
              style={{
                marginTop:
                  "20px",
              }}
            >

              <div className="industry-card">
                <p className="industry-card-label">
                  STUDENT
                </p>

                <h2>
                  {
                    selectedInternship
                      .student
                      ?.name ||
                    "Student"
                  }
                </h2>

                <p>
                  {
                    selectedInternship
                      .student
                      ?.department ||
                    "Department"
                  }
                </p>

                <p>
                  {
                    selectedInternship
                      .student
                      ?.institution ||
                    "Institution"
                  }
                </p>
              </div>

              <div className="industry-card">
                <p className="industry-card-label">
                  INTERNSHIP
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

                <strong>
                  {
                    selectedInternship
                      .progress ||
                    0
                  }%
                </strong>
              </div>

            </section>

            {/* ========================================
                START INTERNSHIP
            ======================================== */}

            <section className="industry-card">
              <p className="industry-card-label">
                INTERNSHIP STATUS
              </p>

              <h2>
                {
                  selectedInternship
                    .status
                }
              </h2>

              {selectedInternship
                .status ===
                "Not Started" && (
                <>
                  <div
                    style={{
                      display:
                        "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit,minmax(220px,1fr))",
                      gap:
                        "14px",
                      marginTop:
                        "20px",
                    }}
                  >
                    <input
                      type="date"
                      value={
                        startForm.startDate
                      }
                      onChange={(event) =>
                        setStartForm(
                          (current) => ({
                            ...current,
                            startDate:
                              event
                                .target
                                .value,
                          })
                        )
                      }
                    />

                    <input
                      type="date"
                      value={
                        startForm.expectedEndDate
                      }
                      onChange={(event) =>
                        setStartForm(
                          (current) => ({
                            ...current,
                            expectedEndDate:
                              event
                                .target
                                .value,
                          })
                        )
                      }
                    />
                  </div>

                  <button
                    className="industry-primary-button"
                    style={{
                      marginTop:
                        "16px",
                    }}
                    onClick={
                      handleStart
                    }
                    disabled={
                      saving
                    }
                  >
                    {saving
                      ? "Starting..."
                      : "Start Internship"}
                  </button>
                </>
              )}
            </section>

            {/* ========================================
                MENTOR
            ======================================== */}

            <section className="industry-card">
              <p className="industry-card-label">
                MENTOR
              </p>

              <h2>
                {
                  selectedInternship
                    .mentor
                    ?.name ||
                  "No mentor assigned"
                }
              </h2>

              <p>
                {selectedInternship
                  .mentor
                  ? "Mentor assigned."
                  : "Assign yourself as the internship mentor for this demo workflow."}
              </p>

              {!selectedInternship
                .mentor && (
                <button
                  className="industry-primary-button"
                  onClick={
                    handleAssignSelf
                  }
                  disabled={
                    saving
                  }
                >
                  {saving
                    ? "Assigning..."
                    : "Assign Me as Mentor"}
                </button>
              )}
            </section>

            {/* ========================================
                FEEDBACK
            ======================================== */}

            <section className="industry-card">
              <p className="industry-card-label">
                MENTOR FEEDBACK
              </p>

              <h2>
                Review student performance
              </h2>

              <form
                onSubmit={
                  handleFeedback
                }
              >
                <div
                  style={{
                    marginTop:
                      "18px",
                  }}
                >
                  <label>
                    Rating
                  </label>

                  <select
                    value={
                      feedbackForm.rating
                    }
                    onChange={(event) =>
                      setFeedbackForm(
                        (current) => ({
                          ...current,
                          rating:
                            event
                              .target
                              .value,
                        })
                      )
                    }
                    style={
                      fieldStyle
                    }
                  >
                    <option value="5">
                      5 / 5
                    </option>

                    <option value="4">
                      4 / 5
                    </option>

                    <option value="3">
                      3 / 5
                    </option>

                    <option value="2">
                      2 / 5
                    </option>

                    <option value="1">
                      1 / 5
                    </option>
                  </select>
                </div>

                <textarea
                  value={
                    feedbackForm.comments
                  }
                  onChange={(event) =>
                    setFeedbackForm(
                      (current) => ({
                        ...current,
                        comments:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                  placeholder="Overall feedback"
                  rows="4"
                  style={
                    textareaStyle
                  }
                />

                <textarea
                  value={
                    feedbackForm.strengths
                  }
                  onChange={(event) =>
                    setFeedbackForm(
                      (current) => ({
                        ...current,
                        strengths:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                  placeholder="Student strengths"
                  rows="3"
                  style={
                    textareaStyle
                  }
                />

                <textarea
                  value={
                    feedbackForm.improvementAreas
                  }
                  onChange={(event) =>
                    setFeedbackForm(
                      (current) => ({
                        ...current,
                        improvementAreas:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                  placeholder="Areas for improvement"
                  rows="3"
                  style={
                    textareaStyle
                  }
                />

                <button
                  type="submit"
                  className="industry-primary-button"
                  disabled={
                    saving
                  }
                >
                  {saving
                    ? "Saving..."
                    : "Save Feedback"}
                </button>
              </form>
            </section>

            {/* ========================================
                COMPLETE
            ======================================== */}

            <section className="industry-card">
              <p className="industry-card-label">
                COMPLETION
              </p>

              <h2>
                Finish internship
              </h2>

              <p>
                Mark the internship complete
                once the student's work has
                finished.
              </p>

              <button
                className="industry-primary-button"
                onClick={
                  handleComplete
                }
                disabled={
                  saving ||
                  selectedInternship.status ===
                    "Completed"
                }
              >
                {selectedInternship
                  .status ===
                "Completed"
                  ? "Internship Completed"
                  : saving
                  ? "Completing..."
                  : "Mark as Completed"}
              </button>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  marginTop: "8px",
  padding: "12px",
  borderRadius: "10px",
  border:
    "1px solid rgba(255,255,255,0.12)",
  background: "#171014",
  color: "#fff",
};

const textareaStyle = {
  ...fieldStyle,
  marginTop: "14px",
  resize: "vertical",
};

export default InternshipManagement;