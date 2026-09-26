import { useEffect, useState } from "react";

import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

const INITIAL_FORM = {
  title: "",
  organization: "",
  description: "",
  category: "Training",
  skills: "",
  level: "Beginner",
  duration: "",
  mode: "Online",
  location: "",
  startDate: "",
  endDate: "",
  registrationDeadline: "",
  programUrl: "",
  certificateProvided: false,
};

function LearningPrograms() {
  const [programs, setPrograms] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchPrograms = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/learning-programs/industry/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch learning programs."
        );
      }

      setPrograms(data.programs || []);
    } catch (err) {
      console.error("Learning programs error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");
      setError("");

      const token = localStorage.getItem("token");

      const skills = form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      const response = await fetch(
        "http://localhost:5000/api/learning-programs",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            title: form.title,
            organization: form.organization,
            description: form.description,
            category: form.category,
            skills,
            level: form.level,
            duration: form.duration,
            mode: form.mode,
            location: form.location,
            startDate: form.startDate || undefined,
            endDate: form.endDate || undefined,
            registrationDeadline:
              form.registrationDeadline || undefined,
            programUrl: form.programUrl,
            certificateProvided:
              form.certificateProvided,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to create program."
        );
      }

      setMessage(
        "Learning program published successfully."
      );

      setForm({
        ...INITIAL_FORM,
        organization: form.organization,
      });

      setShowForm(false);

      await fetchPrograms();
    } catch (err) {
      console.error(
        "Create learning program error:",
        err
      );

      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseProgram = async (programId) => {
    try {
      setMessage("");
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/learning-programs/${programId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            status: "Closed",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to close program."
        );
      }

      setMessage(
        "Learning program closed successfully."
      );

      await fetchPrograms();
    } catch (err) {
      console.error(
        "Close learning program error:",
        err
      );

      setError(err.message);
    }
  };

  const totalPrograms = programs.length;

  const openPrograms = programs.filter(
    (program) => program.status === "Open"
  ).length;

  const totalEnrollments = programs.reduce(
    (sum, program) =>
      sum + (program.enrollments?.length || 0),
    0
  );

  const certificationPrograms =
    programs.filter(
      (program) =>
        program.category === "Certification"
    ).length;

  return (
    <div className="industry-page">

      <IndustrySidebar />

      <main className="industry-main">

        {/* ================= HEADER ================= */}

        <header className="industry-header">

          <div>
            <p className="industry-eyebrow">
              INDUSTRY LEARNING
            </p>

            <h1>
              Learning Programs
            </h1>

            <p>
              Publish industry-relevant training,
              certifications, workshops and mentorship
              opportunities for students.
            </p>
          </div>

          <button
            type="button"
            className="industry-primary-button"
            onClick={() => {
              setShowForm((previous) => !previous);
              setMessage("");
              setError("");
            }}
          >
            {showForm
              ? "Close Form"
              : "Create Learning Program"}
          </button>

        </header>


        {/* ================= MESSAGES ================= */}

        {message && (
          <section className="industry-card">
            <p>
              ✓ {message}
            </p>
          </section>
        )}

        {error && (
          <section className="industry-card">
            <p>
              ! {error}
            </p>
          </section>
        )}


        {/* ================= STATS ================= */}

        <section className="industry-stats">

          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◯
            </span>

            <div>
              <p>
                Total Programs
              </p>

              <h2>
                {loading ? "..." : totalPrograms}
              </h2>

              <small>
                Programs published by your organization
              </small>
            </div>
          </div>


          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◇
            </span>

            <div>
              <p>
                Open Programs
              </p>

              <h2>
                {loading ? "..." : openPrograms}
              </h2>

              <small>
                Currently available to students
              </small>
            </div>
          </div>


          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ◆
            </span>

            <div>
              <p>
                Total Enrollments
              </p>

              <h2>
                {loading
                  ? "..."
                  : totalEnrollments}
              </h2>

              <small>
                Student enrollments across programs
              </small>
            </div>
          </div>


          <div className="industry-stat-card">
            <span className="industry-stat-icon">
              ▣
            </span>

            <div>
              <p>
                Certifications
              </p>

              <h2>
                {loading
                  ? "..."
                  : certificationPrograms}
              </h2>

              <small>
                Programs offering certification
              </small>
            </div>
          </div>

        </section>


        {/* ================= CREATE FORM ================= */}

        {showForm && (
          <section className="industry-card">

            <div className="industry-card-header">

              <div>
                <p className="industry-card-label">
                  CREATE PROGRAM
                </p>

                <h2>
                  Publish a new learning opportunity
                </h2>
              </div>

            </div>


            <form
              onSubmit={handleSubmit}
              style={{
                display: "grid",
                gap: "18px",
                marginTop: "24px",
              }}
            >

              {/* TITLE */}

              <div>
                <label>
                  Program Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. SQL & Database Fundamentals"
                  required
                />
              </div>


              {/* ORGANIZATION */}

              <div>
                <label>
                  Organization
                </label>

                <input
                  type="text"
                  name="organization"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="e.g. SkillBridge Technologies"
                  required
                />
              </div>


              {/* DESCRIPTION */}

              <div>
                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe what students will learn..."
                  rows="5"
                  required
                />
              </div>


              {/* CATEGORY + LEVEL */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(2, minmax(0, 1fr))",
                  gap: "18px",
                }}
              >

                <div>
                  <label>
                    Category
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="Training">
                      Training
                    </option>

                    <option value="Certification">
                      Certification
                    </option>

                    <option value="Workshop">
                      Workshop
                    </option>

                    <option value="Mentorship">
                      Mentorship
                    </option>
                  </select>
                </div>


                <div>
                  <label>
                    Level
                  </label>

                  <select
                    name="level"
                    value={form.level}
                    onChange={handleChange}
                  >
                    <option value="Beginner">
                      Beginner
                    </option>

                    <option value="Intermediate">
                      Intermediate
                    </option>

                    <option value="Advanced">
                      Advanced
                    </option>
                  </select>
                </div>

              </div>


              {/* SKILLS */}

              <div>
                <label>
                  Skills Covered
                </label>

                <input
                  type="text"
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  placeholder="SQL, MongoDB, Data Analysis"
                  required
                />

                <small>
                  Separate multiple skills using commas.
                </small>
              </div>


              {/* DURATION + MODE */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(2, minmax(0, 1fr))",
                  gap: "18px",
                }}
              >

                <div>
                  <label>
                    Duration
                  </label>

                  <input
                    type="text"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="e.g. 4 Weeks"
                  />
                </div>


                <div>
                  <label>
                    Mode
                  </label>

                  <select
                    name="mode"
                    value={form.mode}
                    onChange={handleChange}
                  >
                    <option value="Online">
                      Online
                    </option>

                    <option value="Hybrid">
                      Hybrid
                    </option>

                    <option value="On-site">
                      On-site
                    </option>
                  </select>
                </div>

              </div>


              {/* LOCATION */}

              <div>
                <label>
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Bengaluru"
                />
              </div>


              {/* DATES */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(3, minmax(0, 1fr))",
                  gap: "18px",
                }}
              >

                <div>
                  <label>
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                  />
                </div>


                <div>
                  <label>
                    End Date
                  </label>

                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                  />
                </div>


                <div>
                  <label>
                    Registration Deadline
                  </label>

                  <input
                    type="date"
                    name="registrationDeadline"
                    value={form.registrationDeadline}
                    onChange={handleChange}
                  />
                </div>

              </div>


              {/* PROGRAM URL */}

              <div>
                <label>
                  Program / Registration URL
                </label>

                <input
                  type="url"
                  name="programUrl"
                  value={form.programUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>


              {/* CERTIFICATE */}

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >

                <input
                  type="checkbox"
                  name="certificateProvided"
                  checked={
                    form.certificateProvided
                  }
                  onChange={handleChange}
                />

                Certificate provided on completion
              </label>


              {/* ACTIONS */}

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "8px",
                }}
              >

                <button
                  type="submit"
                  className="industry-primary-button"
                  disabled={submitting}
                >
                  {submitting
                    ? "Publishing..."
                    : "Publish Program →"}
                </button>


                <button
                  type="button"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  Cancel
                </button>

              </div>

            </form>

          </section>
        )}


        {/* ================= PROGRAM LIST ================= */}

        <section className="industry-card">

          <div className="industry-card-header">

            <div>
              <p className="industry-card-label">
                YOUR PROGRAMS
              </p>

              <h2>
                Published learning opportunities
              </h2>
            </div>

            <span>
              {programs.length} programs
            </span>

          </div>


          {loading ? (
            <div
              style={{
                padding: "30px 0",
              }}
            >
              <p>
                Loading your programs...
              </p>
            </div>
          ) : programs.length === 0 ? (
            <div
              style={{
                padding: "30px 0",
              }}
            >
              <h3>
                No learning programs yet.
              </h3>

              <p>
                Create your first training,
                certification, workshop or mentorship
                program for students.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: "18px",
                marginTop: "24px",
              }}
            >

              {programs.map((program) => (
                <div
                  key={program._id}
                  style={{
                    border:
                      "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "14px",
                    padding: "22px",
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "flex-start",
                      gap: "20px",
                    }}
                  >

                    <div>

                      <p className="industry-card-label">
                        {program.category}
                      </p>

                      <h3>
                        {program.title}
                      </h3>

                      <p>
                        {program.description}
                      </p>

                    </div>


                    <span
                      className={
                        program.status === "Open"
                          ? "industry-status active"
                          : "industry-status"
                      }
                    >
                      {program.status}
                    </span>

                  </div>


                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                      marginTop: "14px",
                    }}
                  >

                    <span>
                      {program.level}
                    </span>

                    <span>
                      {program.mode}
                    </span>

                    {program.duration && (
                      <span>
                        {program.duration}
                      </span>
                    )}

                    {program.location && (
                      <span>
                        {program.location}
                      </span>
                    )}

                    <span>
                      {program.enrollments?.length || 0} enrolled
                    </span>

                  </div>


                  {program.skills?.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        marginTop: "16px",
                      }}
                    >

                      {program.skills.map(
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


                  {program.certificateProvided && (
                    <p
                      style={{
                        marginTop: "14px",
                      }}
                    >
                      ✓ Certificate provided
                    </p>
                  )}


                  {program.status === "Open" && (
                    <div
                      style={{
                        marginTop: "18px",
                      }}
                    >

                      <button
                        type="button"
                        onClick={() =>
                          handleCloseProgram(
                            program._id
                          )
                        }
                      >
                        Close Program
                      </button>

                    </div>
                  )}

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default LearningPrograms;