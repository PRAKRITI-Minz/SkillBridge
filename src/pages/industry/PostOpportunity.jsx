import { useState } from "react";
import { useNavigate } from "react-router-dom";

import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function PostOpportunity() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "Internship",
    description: "",
    skillsRequired: "",
    mode: "Hybrid",
    location: "",
    duration: "",
    stipend: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const token = localStorage.getItem("token");
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      if (!token) {
        throw new Error("Please login again.");
      }

      const requiredSkills = formData.skillsRequired
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      if (requiredSkills.length === 0) {
        throw new Error(
          "Please enter at least one required skill."
        );
      }

      if (!formData.deadline) {
        throw new Error(
          "Please select an application deadline."
        );
      }

      const organization =
        storedUser?.name ||
        storedUser?.organization ||
        "SkillBridge Industry";

      const payload = {
        title: formData.title.trim(),
        organization,
        description: formData.description.trim(),
        type: formData.type,
        skillsRequired: requiredSkills,
        duration: formData.duration.trim(),
        mode: formData.mode,
        location: formData.location.trim(),
        deadline: formData.deadline,
        stipend: Number(formData.stipend) || 0,
        status: "Open",
      };

      const response = await fetch(
        "http://localhost:5000/api/opportunities",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to publish opportunity."
        );
      }

      setMessage(
        "Opportunity published successfully. Redirecting..."
      );

      setTimeout(() => {
        navigate("/industry/manage-opportunities");
      }, 700);
    } catch (err) {
      console.error("Publish opportunity error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">
              OPPORTUNITIES
            </p>

            <h1>Post an Opportunity</h1>

            <p>
              Create internships, jobs and live projects
              for students on SkillBridge.
            </p>
          </div>
        </header>

        {message && (
          <section className="industry-card">
            <p>
              <strong>{message}</strong>
            </p>
          </section>
        )}

        {error && (
          <section className="industry-card">
            <p>
              <strong>Error:</strong> {error}
            </p>
          </section>
        )}

        <form onSubmit={handleSubmit}>
          {/* ================= BASIC INFORMATION ================= */}

          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  OPPORTUNITY DETAILS
                </p>

                <h2>Basic Information</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group industry-form-full">
                <label>Opportunity Title</label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Backend Developer Intern"
                  required
                />
              </div>

              <div className="industry-form-group">
                <label>Opportunity Type</label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Internship">
                    Internship
                  </option>

                  <option value="Job">
                    Job
                  </option>

                  <option value="Live Project">
                    Live Project
                  </option>
                </select>
              </div>

              <div className="industry-form-group">
                <label>Work Mode</label>

                <select
                  name="mode"
                  value={formData.mode}
                  onChange={handleChange}
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">
                    On-site
                  </option>
                </select>
              </div>

              <div className="industry-form-group industry-form-full">
                <label>Description</label>

                <textarea
                  rows="5"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the role, responsibilities and expectations..."
                  required
                />
              </div>
            </div>
          </section>

          {/* ================= REQUIREMENTS ================= */}

          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  CANDIDATE REQUIREMENTS
                </p>

                <h2>Skills & Eligibility</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group industry-form-full">
                <label>Required Skills</label>

                <input
                  type="text"
                  name="skillsRequired"
                  value={formData.skillsRequired}
                  onChange={handleChange}
                  placeholder="React, JavaScript, Node.js, MongoDB"
                  required
                />

                <small>
                  Separate skills using commas.
                </small>
              </div>

              <div className="industry-form-group">
                <label>Duration</label>

                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g. 3 Months"
                  required
                />
              </div>

              <div className="industry-form-group">
                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Bengaluru, India"
                  required
                />
              </div>

              <div className="industry-form-group">
                <label>Stipend / Salary</label>

                <input
                  type="number"
                  name="stipend"
                  value={formData.stipend}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 15000"
                />
              </div>
            </div>
          </section>

          {/* ================= APPLICATION ================= */}

          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">
                  APPLICATION
                </p>

                <h2>Application Details</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group">
                <label>Application Deadline</label>

                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          {/* ================= ACTIONS ================= */}

          <section className="industry-form-actions">
            <button
              type="button"
              className="industry-secondary-button"
              onClick={() =>
                navigate("/industry/manage-opportunities")
              }
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="industry-primary-button"
              disabled={loading}
            >
              {loading
                ? "Publishing..."
                : "Publish Opportunity →"}
            </button>
          </section>
        </form>
      </main>
    </div>
  );
}

export default PostOpportunity;