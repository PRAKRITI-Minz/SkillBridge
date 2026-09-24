import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function Collaboration() {
  const collaborationOpportunities = [
    {
      title: "AI for Healthcare Innovation",
      organization: "TechNova Solutions",
      type: "Industry Research",
      status: "Open",
      deadline: "30 Sep 2026",
      description:
        "Collaborative research initiative focused on developing AI-driven solutions for healthcare and clinical applications.",
    },
    {
      title: "Industry-Academia Research Program",
      organization: "Infosys",
      type: "Sponsored Research",
      status: "Open",
      deadline: "05 Oct 2026",
      description:
        "Joint research program connecting faculty researchers with industry experts to solve real-world technology challenges.",
    },
    {
      title: "Digital Education Innovation",
      organization: "SkillBridge Partners",
      type: "Innovation Challenge",
      status: "Open",
      deadline: "12 Oct 2026",
      description:
        "Collaborative initiative exploring technology-enabled approaches to improve learning and academic outcomes.",
    },
  ];

  const activeCollaborations = [
    {
      title: "Healthcare Analytics Research",
      partner: "TechNova Solutions",
      members: "6 Members",
      progress: 72,
      stage: "Research & Development",
    },
    {
      title: "Cloud Infrastructure Study",
      partner: "Infosys",
      members: "4 Members",
      progress: 54,
      stage: "Implementation",
    },
    {
      title: "Academic Skill Mapping",
      partner: "SkillBridge Partners",
      members: "8 Members",
      progress: 38,
      stage: "Pilot Program",
    },
  ];

  return (
    <div className="academia-page">
      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <span className="academia-eyebrow">
              ACADEMIA PORTAL
            </span>

            <h1>Collaboration</h1>

            <p>
              Build meaningful partnerships with industry,
              institutions and research communities.
            </p>
          </div>

          <div className="academia-header-profile">
            <div className="academia-avatar">
              RS
            </div>

            <div>
              <strong>Dr. Rahul Sharma</strong>
              <span>Associate Professor</span>
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="academia-stats-grid">

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◆</div>
            <div>
              <span>Active Collaborations</span>
              <strong>12</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>
            <div>
              <span>Industry Partners</span>
              <strong>08</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◇</div>
            <div>
              <span>Joint Projects</span>
              <strong>21</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">↗</div>
            <div>
              <span>Research Outcomes</span>
              <strong>34</strong>
            </div>
          </div>

        </section>

        {/* Collaboration Opportunities */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                OPPORTUNITIES
              </span>

              <h2>Collaboration Opportunities</h2>
            </div>

            <button className="academia-outline-button">
              View All
            </button>
          </div>

          <div className="academia-collaboration-opportunity-list">

            {collaborationOpportunities.map((opportunity) => (
              <div
                className="academia-collaboration-opportunity"
                key={opportunity.title}
              >

                <div className="academia-collaboration-opportunity-icon">
                  ◆
                </div>

                <div className="academia-collaboration-opportunity-main">
                  <div className="academia-collaboration-title-row">
                    <h3>{opportunity.title}</h3>

                    <span className="academia-collaboration-status">
                      {opportunity.status}
                    </span>
                  </div>

                  <span className="academia-collaboration-organization">
                    {opportunity.organization}
                  </span>

                  <p>{opportunity.description}</p>

                  <div className="academia-collaboration-meta">
                    <span>{opportunity.type}</span>
                    <span>
                      Deadline: {opportunity.deadline}
                    </span>
                  </div>
                </div>

                <button className="academia-primary-button">
                  View Opportunity →
                </button>

              </div>
            ))}

          </div>

        </section>

        {/* Active Collaborations */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                CURRENT WORK
              </span>

              <h2>Active Collaborations</h2>
            </div>

            <button className="academia-outline-button">
              Manage All
            </button>
          </div>

          <div className="academia-active-collaboration-grid">

            {activeCollaborations.map((project) => (
              <div
                className="academia-active-collaboration"
                key={project.title}
              >

                <div className="academia-active-collaboration-top">

                  <div className="academia-collaboration-project-icon">
                    ◈
                  </div>

                  <div>
                    <h3>{project.title}</h3>
                    <span>{project.partner}</span>
                  </div>

                </div>

                <div className="academia-collaboration-project-info">

                  <div>
                    <span>Team</span>
                    <strong>{project.members}</strong>
                  </div>

                  <div>
                    <span>Current Stage</span>
                    <strong>{project.stage}</strong>
                  </div>

                </div>

                <div className="academia-collaboration-progress">

                  <div className="academia-progress-header">
                    <span>Project Progress</span>
                    <strong>{project.progress}%</strong>
                  </div>

                  <div className="academia-progress-track">
                    <div
                      className="academia-progress-fill"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />
                  </div>

                </div>

                <button className="academia-text-button">
                  Open Workspace →
                </button>

              </div>
            ))}

          </div>

        </section>

        {/* Collaboration Types */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                PARTNERSHIPS
              </span>

              <h2>Ways to Collaborate</h2>
            </div>
          </div>

          <div className="academia-collaboration-type-grid">

            <div className="academia-collaboration-type">
              <div className="academia-collaboration-type-icon">
                ◆
              </div>

              <h3>Joint Research</h3>

              <p>
                Work with industry researchers on applied research,
                publications and innovative solutions.
              </p>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-collaboration-type">
              <div className="academia-collaboration-type-icon">
                ◇
              </div>

              <h3>Live Projects</h3>

              <p>
                Bring real-world industry projects into academic
                environments for students and faculty.
              </p>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-collaboration-type">
              <div className="academia-collaboration-type-icon">
                ◈
              </div>

              <h3>Innovation Challenges</h3>

              <p>
                Participate in industry challenges and develop
                practical solutions to emerging problems.
              </p>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

            <div className="academia-collaboration-type">
              <div className="academia-collaboration-type-icon">
                ↗
              </div>

              <h3>Knowledge Exchange</h3>

              <p>
                Organize workshops, guest lectures, mentorship
                sessions and professional knowledge-sharing events.
              </p>

              <button className="academia-text-button">
                Explore →
              </button>
            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="academia-collaboration-cta">

          <div>
            <span className="academia-section-label">
              INDUSTRY × ACADEMIA
            </span>

            <h2>
              Build the next breakthrough together.
            </h2>

            <p>
              Discover organizations, research programs and
              innovation initiatives that match your expertise.
            </p>
          </div>

          <button className="academia-primary-button">
            Start a Collaboration →
          </button>

        </section>

      </main>
    </div>
  );
}

export default Collaboration;