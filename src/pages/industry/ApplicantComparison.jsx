import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function ApplicantComparison() {
  const candidates = [
    {
      name: "Aarav Sharma",
      avatar: "A",
      branch: "CSE",
      cgpa: "8.72",
      match: "94%",
      experience: "2 Projects",
      certifications: "4",
      skills: "React, Node.js, DSA, SQL",
      projects: "3",
      communication: "Strong",
      availability: "Available",
    },
    {
      name: "Priya Singh",
      avatar: "P",
      branch: "CSE",
      cgpa: "8.51",
      match: "91%",
      experience: "3 Projects",
      certifications: "5",
      skills: "Python, SQL, Power BI",
      projects: "4",
      communication: "Strong",
      availability: "Available",
    },
    {
      name: "Rohan Verma",
      avatar: "R",
      branch: "IT",
      cgpa: "8.34",
      match: "88%",
      experience: "2 Projects",
      certifications: "3",
      skills: "React, JavaScript, CSS, Git",
      projects: "3",
      communication: "Good",
      availability: "Available",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">RECRUITMENT</p>
            <h1>Applicant Comparison</h1>
            <p>
              Compare shortlisted candidates across skills, qualifications,
              projects and profile strength.
            </p>
          </div>

          <button className="industry-view-button">
            Back to Applications ←
          </button>
        </header>

        {/* Comparison Summary */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">SHORTLISTED CANDIDATES</p>
              <h2>Software Development Intern</h2>
            </div>

            <span className="industry-status active">
              3 Candidates
            </span>
          </div>

          <div className="industry-comparison-table">
            <div className="industry-comparison-row industry-comparison-header">
              <div className="industry-comparison-label">
                Candidate
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-candidate"
                  key={candidate.name}
                >
                  <div className="industry-candidate-avatar">
                    {candidate.avatar}
                  </div>

                  <div>
                    <strong>{candidate.name}</strong>
                    <span>
                      {candidate.branch} · CGPA {candidate.cgpa}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Match Score */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Match Score
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value highlight"
                  key={candidate.name}
                >
                  {candidate.match}
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Skills
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.skills}
                </div>
              ))}
            </div>

            {/* CGPA */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                CGPA
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.cgpa}
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Projects
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.projects}
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Experience
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.experience}
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Certifications
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.certifications}
                </div>
              ))}
            </div>

            {/* Communication */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Communication
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  {candidate.communication}
                </div>
              ))}
            </div>

            {/* Availability */}
            <div className="industry-comparison-row">
              <div className="industry-comparison-label">
                Availability
              </div>

              {candidates.map((candidate) => (
                <div
                  className="industry-comparison-value"
                  key={candidate.name}
                >
                  <span className="industry-availability">
                    {candidate.availability}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="industry-comparison-row industry-comparison-actions-row">
              <div className="industry-comparison-label">
                Action
              </div>

              {candidates.map((candidate) => (
                <div key={candidate.name}>
                  <button className="industry-primary-small-button">
                    Shortlist
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Insights */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">SKILL ALIGNMENT</p>
                <h2>Requirement Coverage</h2>
              </div>
            </div>

            <div className="industry-comparison-bars">
              <div>
                <div>
                  <span>Aarav Sharma</span>
                  <strong>94%</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "94%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div>
                  <span>Priya Singh</span>
                  <strong>91%</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "91%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div>
                  <span>Rohan Verma</span>
                  <strong>88%</strong>
                </div>

                <div className="industry-progress-track">
                  <div
                    className="industry-progress-fill"
                    style={{ width: "88%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">PROFILE COMPLETENESS</p>
                <h2>Candidate Profiles</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Aarav Sharma</span>
                <strong>96%</strong>
              </div>

              <div>
                <span>Priya Singh</span>
                <strong>93%</strong>
              </div>

              <div>
                <span>Rohan Verma</span>
                <strong>89%</strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ApplicantComparison;