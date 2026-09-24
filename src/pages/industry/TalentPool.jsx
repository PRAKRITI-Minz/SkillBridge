import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function TalentPool() {
  const candidates = [
    {
      name: "Aarav Sharma",
      branch: "CSE",
      college: "IIT (ISM) Dhanbad",
      cgpa: "8.72",
      skills: "React, Node.js, DSA, SQL",
      match: "94%",
      experience: "3 Projects",
      status: "Available",
      avatar: "A",
    },
    {
      name: "Priya Singh",
      branch: "CSE",
      college: "IIT (ISM) Dhanbad",
      cgpa: "8.51",
      skills: "Python, SQL, Power BI, Excel",
      match: "91%",
      experience: "4 Projects",
      status: "Available",
      avatar: "P",
    },
    {
      name: "Rohan Verma",
      branch: "IT",
      college: "IIT (ISM) Dhanbad",
      cgpa: "8.34",
      skills: "React, JavaScript, CSS, Git",
      match: "88%",
      experience: "3 Projects",
      status: "Available",
      avatar: "R",
    },
    {
      name: "Ananya Das",
      branch: "CSE",
      college: "IIT (ISM) Dhanbad",
      cgpa: "8.19",
      skills: "Java, Spring, SQL, Git",
      match: "83%",
      experience: "2 Projects",
      status: "Open to Offers",
      avatar: "A",
    },
    {
      name: "Kunal Mehta",
      branch: "CSE",
      college: "IIT (ISM) Dhanbad",
      cgpa: "7.96",
      skills: "AWS, Docker, Linux, Python",
      match: "79%",
      experience: "3 Projects",
      status: "Available",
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
            <h1>Talent Pool</h1>
            <p>
              Discover promising candidates and maintain a reusable pool of
              industry-ready talent.
            </p>
          </div>

          <button className="industry-primary-button">
            + Add Candidate
          </button>
        </header>

        {/* Talent Stats */}
        <section className="industry-stats">
          <div className="industry-stat-card">
            <span className="industry-stat-icon">◯</span>
            <div>
              <p>Total Profiles</p>
              <h2>1,248</h2>
              <small>Profiles available to discover</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◇</span>
            <div>
              <p>Saved Candidates</p>
              <h2>184</h2>
              <small>Added to your talent pool</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">◆</span>
            <div>
              <p>Strong Matches</p>
              <h2>62</h2>
              <small>Above 85% skill match</small>
            </div>
          </div>

          <div className="industry-stat-card">
            <span className="industry-stat-icon">♢</span>
            <div>
              <p>Available Now</p>
              <h2>96</h2>
              <small>Open for opportunities</small>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">CANDIDATE DATABASE</p>
              <h2>Discover Talent</h2>
            </div>

            <button className="industry-view-button">
              Advanced Filters ↓
            </button>
          </div>

          <div className="industry-filter-row">
            <input
              type="text"
              placeholder="Search by candidate, skill or college..."
            />

            <select defaultValue="All Branches">
              <option>All Branches</option>
              <option>CSE</option>
              <option>IT</option>
              <option>ECE</option>
              <option>EEE</option>
            </select>

            <select defaultValue="Highest Match">
              <option>Highest Match</option>
              <option>Highest CGPA</option>
              <option>Most Projects</option>
              <option>Recently Added</option>
            </select>
          </div>

          {/* Candidate List */}
          <div className="industry-talent-list">
            {candidates.map((candidate, index) => (
              <div
                className="industry-talent-row"
                key={index}
              >
                <div className="industry-candidate-avatar">
                  {candidate.avatar}
                </div>

                <div className="industry-talent-main">
                  <strong>{candidate.name}</strong>

                  <span>
                    {candidate.branch} · {candidate.college}
                  </span>

                  <div className="industry-talent-skills">
                    {candidate.skills
                      .split(", ")
                      .map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                  </div>
                </div>

                <div className="industry-talent-detail">
                  <span>CGPA</span>
                  <strong>{candidate.cgpa}</strong>
                </div>

                <div className="industry-talent-detail">
                  <span>Match</span>
                  <strong>{candidate.match}</strong>
                </div>

                <div className="industry-talent-detail">
                  <span>Projects</span>
                  <strong>{candidate.experience}</strong>
                </div>

                <span className="industry-status active">
                  {candidate.status}
                </span>

                <div className="industry-talent-actions">
                  <button>Profile</button>
                  <button>Save</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Talent Pool Categories */}
        <section className="industry-grid">
          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">TALENT SEGMENTS</p>
                <h2>Saved Talent</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Software Development</span>
                <strong>72</strong>
              </div>

              <div>
                <span>Data & Analytics</span>
                <strong>48</strong>
              </div>

              <div>
                <span>Cloud & DevOps</span>
                <strong>31</strong>
              </div>

              <div>
                <span>Product & Design</span>
                <strong>19</strong>
              </div>

              <div>
                <span>Research</span>
                <strong>14</strong>
              </div>
            </div>
          </div>

          <div className="industry-card">
            <div className="industry-card-header">
              <div>
                <p className="industry-card-label">PROFILE QUALITY</p>
                <h2>Talent Pool Insights</h2>
              </div>
            </div>

            <div className="industry-gap-list">
              <div>
                <span>Verified Skills</span>
                <strong>91%</strong>
              </div>

              <div>
                <span>Verified Certifications</span>
                <strong>76%</strong>
              </div>

              <div>
                <span>Completed Projects</span>
                <strong>84%</strong>
              </div>

              <div>
                <span>Complete Profiles</span>
                <strong>88%</strong>
              </div>

              <div>
                <span>Open to Opportunities</span>
                <strong>67%</strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default TalentPool;