import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function Consultancy() {
  const consultancyProjects = [
    {
      title: "Healthcare Data Analytics",
      organization: "TechNova Solutions",
      type: "Industry Consultancy",
      duration: "6 Months",
      status: "Active",
      value: "₹3.2L",
      description:
        "Consultancy project focused on building analytics solutions for healthcare data and institutional decision-making.",
    },
    {
      title: "AI-Based Process Optimization",
      organization: "Infosys",
      type: "Technology Consultancy",
      duration: "4 Months",
      status: "Active",
      value: "₹2.8L",
      description:
        "Industry collaboration focused on applying AI techniques to improve operational workflows and productivity.",
    },
    {
      title: "Digital Learning Transformation",
      organization: "SkillBridge Partners",
      type: "Academic Consultancy",
      duration: "3 Months",
      status: "Completed",
      value: "₹1.6L",
      description:
        "Consultancy initiative focused on improving digital learning systems and technology-enabled academic processes.",
    },
  ];

  const consultancyServices = [
    {
      icon: "◈",
      title: "Technical Consulting",
      description:
        "Provide technical expertise and solutions for industry technology challenges.",
    },
    {
      icon: "◇",
      title: "Research Consulting",
      description:
        "Support organizations with research, experimentation, analysis and innovation.",
    },
    {
      icon: "◆",
      title: "Data & AI Consulting",
      description:
        "Help organizations use data science, machine learning and AI for practical problems.",
    },
    {
      icon: "▤",
      title: "Academic Consulting",
      description:
        "Support institutions with curriculum, learning technology and academic transformation.",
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

            <h1>Consultancy</h1>

            <p>
              Manage consultancy projects and provide academic
              expertise to industry and institutions.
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
              <span>Active Projects</span>
              <strong>05</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◈</div>
            <div>
              <span>Completed Projects</span>
              <strong>12</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">◇</div>
            <div>
              <span>Industry Partners</span>
              <strong>08</strong>
            </div>
          </div>

          <div className="academia-stat-card">
            <div className="academia-stat-icon">₹</div>
            <div>
              <span>Consultancy Value</span>
              <strong>₹18.6L</strong>
            </div>
          </div>

        </section>

        {/* Services */}
        <section className="academia-section">
          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                EXPERTISE
              </span>
              <h2>Consultancy Services</h2>
            </div>

            <button className="academia-outline-button">
              View All Services
            </button>
          </div>

          <div className="academia-consultancy-service-grid">

            {consultancyServices.map((service) => (
              <div
                className="academia-consultancy-service"
                key={service.title}
              >
                <div className="academia-consultancy-service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button className="academia-text-button">
                  Explore →
                </button>
              </div>
            ))}

          </div>
        </section>

        {/* Projects */}
        <section className="academia-section">

          <div className="academia-section-heading">
            <div>
              <span className="academia-section-label">
                PROJECTS
              </span>

              <h2>Consultancy Projects</h2>
            </div>

            <button className="academia-primary-button">
              + New Consultancy
            </button>
          </div>

          <div className="academia-consultancy-list">

            {consultancyProjects.map((project) => (
              <div
                className="academia-consultancy-project"
                key={project.title}
              >

                <div className="academia-consultancy-project-top">

                  <div className="academia-consultancy-project-icon">
                    ◆
                  </div>

                  <div className="academia-consultancy-project-title">
                    <h3>{project.title}</h3>

                    <span>
                      {project.organization}
                    </span>
                  </div>

                  <span
                    className={`academia-project-status ${
                      project.status === "Active"
                        ? "active"
                        : "completed"
                    }`}
                  >
                    {project.status}
                  </span>

                </div>

                <p className="academia-consultancy-description">
                  {project.description}
                </p>

                <div className="academia-consultancy-meta">

                  <div>
                    <span>Project Type</span>
                    <strong>{project.type}</strong>
                  </div>

                  <div>
                    <span>Duration</span>
                    <strong>{project.duration}</strong>
                  </div>

                  <div>
                    <span>Project Value</span>
                    <strong>{project.value}</strong>
                  </div>

                </div>

                <div className="academia-consultancy-actions">
                  <button className="academia-outline-button">
                    View Details
                  </button>

                  <button className="academia-text-button">
                    Manage Project →
                  </button>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* Collaboration CTA */}
        <section className="academia-consultancy-cta">

          <div>
            <span className="academia-section-label">
              INDUSTRY ENGAGEMENT
            </span>

            <h2>
              Turn academic expertise into real-world impact.
            </h2>

            <p>
              Connect with organizations looking for faculty
              expertise, research support and technology
              consultancy.
            </p>
          </div>

          <button className="academia-primary-button">
            Find Consultancy Opportunities →
          </button>

        </section>

      </main>
    </div>
  );
}

export default Consultancy;