import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function CandidateMatching() {
  const candidates = [
    {
      name: "Aarav Sharma",
      branch: "CSE",
      cgpa: "8.72",
      match: "94%",
      skills: "React, Node.js, DSA, SQL",
      strengths: "Frontend, Backend",
      gap: "Cloud Computing",
      availability: "Available",
      avatar: "A",
    },
    {
      name: "Priya Singh",
      branch: "CSE",
      cgpa: "8.51",
      match: "91%",
      skills: "Python, SQL, Power BI, Excel",
      strengths: "Data Analytics",
      gap: "Machine Learning",
      availability: "Available",
      avatar: "P",
    },
    {
      name: "Rohan Verma",
      branch: "IT",
      cgpa: "8.34",
      match: "88%",
      skills: "React, JavaScript, CSS, Git",
      strengths: "Frontend Development",
      gap: "Node.js",
      availability: "Available",
      avatar: "R",
    },
    {
      name: "Ananya Das",
      branch: "CSE",
      cgpa: "8.19",
      match: "83%",
      skills: "Java, Spring, SQL, Git",
      strengths: "Backend Development",
      gap: "React",
      availability: "Available",
      avatar: "A",
    },
    {
      name: "Kunal Mehta",
      branch: "CSE",
      cgpa: "7.96",
      match: "79%",
      skills: "AWS, Docker, Linux, Python",
      strengths: "Cloud & DevOps",
      gap: "Kubernetes",
      availability: "Busy",
      avatar: "K",
    },
  ];

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">TALENT DISCOVERY</p>
            <h1>Candidate Matching</h1>
            <p>
              Find students and candidates whose skills, qualifications and
              career profiles match your hiring requirements.
            </p>
          </div>

          <button className="industry-primary-button">
            Create Requirement
          </button>
        </header>

        {/* Requirement Summary */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">MATCHING REQUIREMENT</p>
              <h2>Software Development Intern</h2>
            </div>

            <span className="industry-status active">
              Active
            </span>
          </div>

          <div className="industry-requirement-grid">
            <div>
              <span>Required Skills</span>
              <strong>React · Node.js · SQL · DSA</strong>
            </div>

            <div>
              <span>Minimum CGPA</span>
              <strong>7.50</strong>
            </div>

            <div>
              <span>Eligible Branches</span>
              <strong>CSE · IT · ECE</strong>
            </div>

            <div>
              <span>Experience</span>
              <strong>Students / Freshers</strong>
            </div>
          </div>
        </section>

        {/* Matching Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Profiles Analyzed</p>
              <h2>1,248</h2>
              <small>Across registered students</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Matching Profiles</p>
              <h2>184</h2>
              <small>Meeting core requirements</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Strong Matches</p>
              <h2>62</h2>
              <small>Above 85% match</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">♢</span>
            <div>
              <p>Shortlisted</p>
              <h2>24</h2>
              <small>Added to hiring pipeline</small>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">SMART MATCHING</p>
              <h2>Recommended Candidates</h2>
            </div>

            <button className="industry-view-button">
              Adjust Criteria ↓
            </button>
          </div>

          <div className="industry-filter-row">
            <input
              type="text"
              placeholder="Search by name or skill..."
            />

            <select defaultValue="All Branches">
              <option>All Branches</option>
              <option>CSE</option>
              <option>IT</option>
              <option>ECE</option>
              <option>EEE</option>
            </select>

            <select defaultValue="Match: Highest">
              <option>Match: Highest</option>
              <option>Match: Lowest</option>
              <option>CGPA: Highest</option>
            </select>
          </div>

          {/* Candidate Cards */}
          <div className="industry-matching-list">
            {candidates.map((candidate, index) => (
              <div
                className="industry-matching-card"
                key={index}
              >
                <div className="industry-matching-top">
                  <div className="industry-candidate-avatar">
                    {candidate.avatar}
                  </div>

                  <div className="industry-matching-name">
                    <strong>{candidate.name}</strong>
                    <span>
                      {candidate.branch} · CGPA {candidate.cgpa}
                    </span>
                  </div>

                  <div className="industry-match-badge">
                    <strong>{candidate.match}</strong>
                    <span>Match</span>
                  </div>
                </div>

                <div className="industry-matching-details">
                  <div>
                    <span>Skills</span>
                    <strong>{candidate.skills}</strong>
                  </div>

                  <div>
                    <span>Strengths</span>
                    <strong>{candidate.strengths}</strong>
                  </div>

                  <div>
                    <span>Skill Gap</span>
                    <strong>{candidate.gap}</strong>
                  </div>

                  <div>
                    <span>Availability</span>
                    <strong>{candidate.availability}</strong>
                  </div>
                </div>

                <div className="industry-matching-actions">
                  <button className="industry-candidate-button">
                    View Profile
                  </button>

                  <button className="industry-candidate-button">
                    Match Explanation
                  </button>

                  <button className="industry-primary-small-button">
                    Shortlist →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How Matching Works */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">MATCHING LOGIC</p>
              <h2>How Candidate Matching Works</h2>
            </div>
          </div>

          <div className="industry-matching-steps">
            <div>
              <span>01</span>
              <strong>Skill Alignment</strong>
              <p>
                Compare required skills with verified candidate skills.
              </p>
            </div>

            <div>
              <span>02</span>
              <strong>Eligibility</strong>
              <p>
                Check branch, qualification and CGPA requirements.
              </p>
            </div>

            <div>
              <span>03</span>
              <strong>Profile Strength</strong>
              <p>
                Consider projects, certifications and experience.
              </p>
            </div>

            <div>
              <span>04</span>
              <strong>Match Score</strong>
              <p>
                Generate an explainable compatibility score.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CandidateMatching;