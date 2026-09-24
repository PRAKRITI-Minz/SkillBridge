import InstitutionSidebar from "./InstitutionSidebar";

function SkillGapAnalysis() {
  return (
    <div className="institution-page">
      <InstitutionSidebar />

      <main className="institution-main">
        <header className="institution-header">
          <div>
            <p className="institution-eyebrow">SKILL GAP ANALYSIS</p>
            <h1>Skill Gap Analysis</h1>
            <p>
              Identify competency gaps between current student skills
              and industry requirements.
            </p>
          </div>

          <div className="institution-profile">
            <div className="institution-avatar">I</div>
            <div>
              <strong>IIT (ISM) Dhanbad</strong>
              <span>Institution Admin</span>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="institution-stats">
          <div className="institution-stat-card">
            <span className="stat-icon">◇</span>
            <div>
              <p>Skills Analyzed</p>
              <h2>42</h2>
              <small>Across all departments</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◆</span>
            <div>
              <p>Critical Gaps</p>
              <h2>08</h2>
              <small>Require immediate attention</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">◯</span>
            <div>
              <p>Moderate Gaps</p>
              <h2>14</h2>
              <small>Development recommended</small>
            </div>
          </div>

          <div className="institution-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <p>Skills on Track</p>
              <h2>20</h2>
              <small>Meeting industry expectations</small>
            </div>
          </div>
        </section>

        {/* Critical Gaps */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">INDUSTRY ALIGNMENT</p>
              <h2>Critical Skill Gaps</h2>
            </div>

            <button className="view-button">
              Full Gap Report →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>System Design</span>
                <strong>42% gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "42%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Cloud & DevOps</span>
                <strong>38% gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "38%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Data Analytics</span>
                <strong>31% gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "31%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>AI & Machine Learning</span>
                <strong>29% gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "29%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Professional Communication</span>
                <strong>26% gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "26%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Gap Details */}
        <section className="institution-grid">
          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">TECHNICAL SKILLS</p>
                <h2>Technical Skill Gaps</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>System Design</span>
                <strong>42%</strong>
              </div>

              <div className="gap-row">
                <span>Cloud Computing</span>
                <strong>38%</strong>
              </div>

              <div className="gap-row">
                <span>DevOps</span>
                <strong>36%</strong>
              </div>

              <div className="gap-row">
                <span>Machine Learning</span>
                <strong>29%</strong>
              </div>

              <div className="gap-row">
                <span>Cybersecurity</span>
                <strong>24%</strong>
              </div>
            </div>
          </div>

          <div className="institution-card">
            <div className="institution-card-header">
              <div>
                <p className="card-label">PROFESSIONAL SKILLS</p>
                <h2>Soft Skill Gaps</h2>
              </div>
            </div>

            <div className="gap-list">
              <div className="gap-row">
                <span>Communication</span>
                <strong>26%</strong>
              </div>

              <div className="gap-row">
                <span>Leadership</span>
                <strong>22%</strong>
              </div>

              <div className="gap-row">
                <span>Team Collaboration</span>
                <strong>19%</strong>
              </div>

              <div className="gap-row">
                <span>Problem Solving</span>
                <strong>17%</strong>
              </div>

              <div className="gap-row">
                <span>Presentation Skills</span>
                <strong>15%</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Department Gap Analysis */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">DEPARTMENT ANALYSIS</p>
              <h2>Skill Gap by Department</h2>
            </div>

            <button className="view-button">
              Compare Departments →
            </button>
          </div>

          <div className="skill-progress-list">
            <div className="skill-progress-item">
              <div>
                <span>Computer Science & Engineering</span>
                <strong>18% average gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "18%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electronics & Communication</span>
                <strong>24% average gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "24%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Electrical Engineering</span>
                <strong>28% average gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "28%" }}
                ></div>
              </div>
            </div>

            <div className="skill-progress-item">
              <div>
                <span>Mechanical Engineering</span>
                <strong>32% average gap</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: "32%" }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended Actions */}
        <section className="institution-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">ACTION PLAN</p>
              <h2>Recommended Development Areas</h2>
            </div>

            <button className="view-button">
              Create Program →
            </button>
          </div>

          <div className="partner-list">
            <div className="partner-row">
              <div className="partner-logo">1</div>

              <div>
                <strong>System Design Workshop</strong>
                <span>
                  Focus on scalable architecture and real-world systems
                </span>
              </div>

              <small>High</small>
            </div>

            <div className="partner-row">
              <div className="partner-logo">2</div>

              <div>
                <strong>Cloud & DevOps Training</strong>
                <span>
                  Practical cloud deployment and DevOps workflows
                </span>
              </div>

              <small>High</small>
            </div>

            <div className="partner-row">
              <div className="partner-logo">3</div>

              <div>
                <strong>Data Analytics Program</strong>
                <span>
                  Industry-oriented analytics and visualization skills
                </span>
              </div>

              <small>Medium</small>
            </div>

            <div className="partner-row">
              <div className="partner-logo">4</div>

              <div>
                <strong>Professional Communication</strong>
                <span>
                  Interview, presentation and workplace communication
                </span>
              </div>

              <small>Medium</small>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="institution-card activity-card">
          <div className="institution-card-header">
            <div>
              <p className="card-label">RECENT ACTIVITY</p>
              <h2>Skill Gap Updates</h2>
            </div>

            <button className="view-button">
              View All →
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  System Design identified as a critical skill gap
                </strong>
                <p>Industry alignment analysis</p>
              </div>

              <small>Today</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  86 students enrolled in Cloud & DevOps training
                </strong>
                <p>Skill development</p>
              </div>

              <small>Yesterday</small>
            </div>

            <div className="activity-row">
              <span className="activity-dot"></span>

              <div>
                <strong>
                  Data Analytics gap reduced by 8%
                </strong>
                <p>Skill improvement</p>
              </div>

              <small>3 days ago</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SkillGapAnalysis;