import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function ResearchProjects() {
  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">
              RESEARCH PROJECTS
            </p>

            <h1>
              Research <span>Projects</span>
            </h1>

            <p className="academia-header-text">
              Manage ongoing research, discover industry-funded projects
              and build collaborative research partnerships.
            </p>
          </div>

          <div className="academia-profile">
            <div className="academia-avatar">DS</div>

            <div>
              <strong>Dr. Sharma</strong>
              <span>Faculty Member</span>
            </div>
          </div>
        </header>


        {/* Stats */}
        <section className="academia-stats">

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◇</div>

            <div>
              <span>Active Projects</span>
              <strong>08</strong>
              <small>5 ongoing research projects</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>

            <div>
              <span>Industry Projects</span>
              <strong>03</strong>
              <small>Collaborative projects</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>

            <div>
              <span>Publications</span>
              <strong>24</strong>
              <small>Across multiple journals</small>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">♢</div>

            <div>
              <span>Funding</span>
              <strong>₹18.4L</strong>
              <small>Active research grants</small>
            </div>
          </div>

        </section>


        {/* Research Areas */}
        <section className="academia-card">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                RESEARCH AREAS
              </p>

              <h2>Areas of Research</h2>
            </div>

            <button className="academia-text-button">
              Manage areas →
            </button>
          </div>

          <div className="academia-research-area-grid">

            <div className="academia-research-area">
              <div className="academia-research-area-icon">
                AI
              </div>

              <div>
                <h3>Artificial Intelligence</h3>
                <p>04 active projects</p>
              </div>
            </div>

            <div className="academia-research-area">
              <div className="academia-research-area-icon">
                ML
              </div>

              <div>
                <h3>Machine Learning</h3>
                <p>03 active projects</p>
              </div>
            </div>

            <div className="academia-research-area">
              <div className="academia-research-area-icon">
                HT
              </div>

              <div>
                <h3>Healthcare Technology</h3>
                <p>02 active projects</p>
              </div>
            </div>

            <div className="academia-research-area">
              <div className="academia-research-area-icon">
                DS
              </div>

              <div>
                <h3>Data Science</h3>
                <p>02 active projects</p>
              </div>
            </div>

          </div>

        </section>


        {/* Projects */}
        <section className="academia-card academia-research-project-section">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                ACTIVE RESEARCH
              </p>

              <h2>My Research Projects</h2>
            </div>

            <button className="academia-primary-button">
              + New Project
            </button>
          </div>


          <div className="academia-research-project-list">

            {/* Project 1 */}
            <div className="academia-research-project">

              <div className="academia-project-icon">
                AI
              </div>

              <div className="academia-project-content">

                <div className="academia-project-title-row">
                  <div>
                    <h3>
                      AI-Based Early Disease Detection
                    </h3>

                    <p>
                      Healthcare Technology • Industry Collaboration
                    </p>
                  </div>

                  <span className="academia-project-status ongoing">
                    Ongoing
                  </span>
                </div>

                <p className="academia-project-description">
                  Developing an intelligent diagnostic support system
                  using machine learning and medical data analysis.
                </p>

                <div className="academia-project-progress">
                  <div>
                    <span>Project Progress</span>
                    <strong>72%</strong>
                  </div>

                  <div className="academia-progress">
                    <div
                      className="academia-progress-fill"
                      style={{ width: "72%" }}
                    />
                  </div>
                </div>

                <div className="academia-project-meta">
                  <span>Funding: ₹6.5L</span>
                  <span>Team: 5 Researchers</span>
                  <span>Industry: TechNova Solutions</span>
                </div>

              </div>

            </div>


            {/* Project 2 */}
            <div className="academia-research-project">

              <div className="academia-project-icon">
                ML
              </div>

              <div className="academia-project-content">

                <div className="academia-project-title-row">
                  <div>
                    <h3>
                      Explainable Machine Learning Models
                    </h3>

                    <p>
                      Machine Learning • Sponsored Research
                    </p>
                  </div>

                  <span className="academia-project-status ongoing">
                    Ongoing
                  </span>
                </div>

                <p className="academia-project-description">
                  Researching interpretable machine learning techniques
                  for high-stakes decision-making systems.
                </p>

                <div className="academia-project-progress">
                  <div>
                    <span>Project Progress</span>
                    <strong>54%</strong>
                  </div>

                  <div className="academia-progress">
                    <div
                      className="academia-progress-fill"
                      style={{ width: "54%" }}
                    />
                  </div>
                </div>

                <div className="academia-project-meta">
                  <span>Funding: ₹4.2L</span>
                  <span>Team: 4 Researchers</span>
                  <span>Industry: Infosys</span>
                </div>

              </div>

            </div>


            {/* Project 3 */}
            <div className="academia-research-project">

              <div className="academia-project-icon">
                DS
              </div>

              <div className="academia-project-content">

                <div className="academia-project-title-row">
                  <div>
                    <h3>
                      Academic Skill Gap Analytics
                    </h3>

                    <p>
                      Data Science • Institutional Research
                    </p>
                  </div>

                  <span className="academia-project-status planning">
                    Planning
                  </span>
                </div>

                <p className="academia-project-description">
                  Analyzing student skill data to identify academic-industry
                  gaps and improve curriculum alignment.
                </p>

                <div className="academia-project-progress">
                  <div>
                    <span>Project Progress</span>
                    <strong>28%</strong>
                  </div>

                  <div className="academia-progress">
                    <div
                      className="academia-progress-fill"
                      style={{ width: "28%" }}
                    />
                  </div>
                </div>

                <div className="academia-project-meta">
                  <span>Funding: Institutional</span>
                  <span>Team: 6 Researchers</span>
                  <span>Industry: SkillBridge Partners</span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* Research Opportunities */}
        <section className="academia-card academia-research-opportunities">

          <div>
            <p className="academia-card-label">
              RESEARCH COLLABORATION
            </p>

            <h2>
              Discover new research opportunities
            </h2>

            <p>
              Connect with industries and institutions looking for
              research expertise, technology partnerships and innovation.
            </p>
          </div>

          <button className="academia-primary-button">
            Explore Opportunities →
          </button>

        </section>

      </main>
    </div>
  );
}

export default ResearchProjects;