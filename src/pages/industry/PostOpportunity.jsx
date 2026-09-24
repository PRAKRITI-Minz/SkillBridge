import { useState } from "react";
import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function PostOpportunity() {
  const [opportunityType, setOpportunityType] = useState("Internship");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Opportunity created successfully!");
  };

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">OPPORTUNITIES</p>
            <h1>Post an Opportunity</h1>
            <p>
              Create internships, jobs, apprenticeships and other
              industry opportunities for students and professionals.
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit}>

          {/* Basic Information */}
          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">OPPORTUNITY DETAILS</p>
                <h2>Basic Information</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group industry-form-full">
                <label>Opportunity Title</label>
                <input
                  type="text"
                  placeholder="e.g. Software Development Intern"
                  required
                />
              </div>

              <div className="industry-form-group">
                <label>Opportunity Type</label>

                <select
                  value={opportunityType}
                  onChange={(e) => setOpportunityType(e.target.value)}
                >
                  <option>Internship</option>
                  <option>Full-time Job</option>
                  <option>Part-time Job</option>
                  <option>Apprenticeship</option>
                  <option>Live Project</option>
                </select>
              </div>

              <div className="industry-form-group">
                <label>Department</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select department
                  </option>
                  <option>Software Development</option>
                  <option>Data & Analytics</option>
                  <option>Product</option>
                  <option>Cloud & Infrastructure</option>
                  <option>Cybersecurity</option>
                  <option>Research & Development</option>
                </select>
              </div>

              <div className="industry-form-group industry-form-full">
                <label>Description</label>

                <textarea
                  rows="5"
                  placeholder="Describe the role, responsibilities and project..."
                  required
                ></textarea>
              </div>
            </div>
          </section>

          {/* Requirements */}
          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">CANDIDATE REQUIREMENTS</p>
                <h2>Skills & Eligibility</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group">
                <label>Required Skills</label>

                <input
                  type="text"
                  placeholder="React, Node.js, SQL, DSA"
                />
              </div>

              <div className="industry-form-group">
                <label>Minimum Qualification</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select qualification
                  </option>
                  <option>B.Tech / B.E.</option>
                  <option>M.Tech / M.E.</option>
                  <option>MCA</option>
                  <option>MBA</option>
                  <option>Any Graduate</option>
                </select>
              </div>

              <div className="industry-form-group">
                <label>Experience Level</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select experience
                  </option>
                  <option>Students</option>
                  <option>Freshers</option>
                  <option>0–1 Years</option>
                  <option>1–3 Years</option>
                  <option>3+ Years</option>
                </select>
              </div>

              <div className="industry-form-group">
                <label>Eligible Branches</label>

                <input
                  type="text"
                  placeholder="CSE, IT, ECE"
                />
              </div>

              <div className="industry-form-group">
                <label>Minimum CGPA</label>

                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  placeholder="e.g. 7.00"
                />
              </div>

              <div className="industry-form-group">
                <label>Number of Positions</label>

                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 10"
                />
              </div>
            </div>
          </section>

          {/* Work Details */}
          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">WORK DETAILS</p>
                <h2>Location & Compensation</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group">
                <label>Work Mode</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select work mode
                  </option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                  <option>On-site</option>
                </select>
              </div>

              <div className="industry-form-group">
                <label>Location</label>

                <input
                  type="text"
                  placeholder="e.g. Bengaluru, India"
                />
              </div>

              <div className="industry-form-group">
                <label>Duration</label>

                <input
                  type="text"
                  placeholder="e.g. 6 Months"
                />
              </div>

              <div className="industry-form-group">
                <label>Stipend / Salary</label>

                <input
                  type="text"
                  placeholder="e.g. ₹25,000 / month"
                />
              </div>
            </div>
          </section>

          {/* Application Details */}
          <section className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">APPLICATION</p>
                <h2>Application Details</h2>
              </div>
            </div>

            <div className="industry-form-grid">
              <div className="industry-form-group">
                <label>Application Deadline</label>

                <input
                  type="date"
                  required
                />
              </div>

              <div className="industry-form-group">
                <label>Interview Process</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select process
                  </option>
                  <option>Online Assessment → Interview</option>
                  <option>Resume Screening → Interview</option>
                  <option>Direct Interview</option>
                  <option>Technical Assessment → Interview</option>
                </select>
              </div>
            </div>
          </section>

          {/* Actions */}
          <section className="industry-form-actions">
            <button
              type="button"
              className="industry-secondary-button"
            >
              Save as Draft
            </button>

            <button
              type="submit"
              className="industry-primary-button"
            >
              Publish Opportunity →
            </button>
          </section>

        </form>
      </main>
    </div>
  );
}

export default PostOpportunity;