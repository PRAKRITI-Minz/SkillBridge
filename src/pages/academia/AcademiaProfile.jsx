import AcademiaSidebar from "./AcademiaSidebar";
import "./AcademiaDashboard.css";

function AcademiaProfile() {
  return (
    <div className="academia-page">

      <AcademiaSidebar />

      <main className="academia-main">

        {/* Header */}
        <header className="academia-header">
          <div>
            <p className="academia-eyebrow">
              ACADEMIA PORTAL
            </p>

            <h1>
              Faculty <span>Profile</span>
            </h1>

            <p className="academia-header-text">
              Manage your academic profile, expertise and professional
              information used for industry and research collaborations.
            </p>
          </div>

          <div className="academia-profile">
            <div className="academia-avatar">
              DS
            </div>

            <div>
              <strong>Dr. Sharma</strong>
              <span>Faculty Member</span>
            </div>
          </div>
        </header>


        {/* Profile Overview */}
        <section className="academia-card">

          <div className="academia-card-header">
            <div>
              <p className="academia-card-label">
                PROFILE OVERVIEW
              </p>

              <h2>Academic Information</h2>
            </div>

            <button className="academia-text-button">
              Edit Profile
            </button>
          </div>

          <div className="academia-profile-overview">

            <div className="academia-large-avatar">
              DS
            </div>

            <div className="academia-profile-main">
              <h2>Dr. Rahul Sharma</h2>

              <p>
                Associate Professor • Department of Computer Science
              </p>

              <span>
                IIT (ISM) Dhanbad
              </span>
            </div>

            <div className="academia-profile-status">
              <span className="academia-status active">
                Profile Verified
              </span>
            </div>

          </div>

        </section>


        {/* Information Grid */}
        <section className="academia-profile-grid">

          {/* Personal Details */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  PERSONAL DETAILS
                </p>

                <h2>Basic Information</h2>
              </div>
            </div>

            <div className="academia-info-grid">

              <div className="academia-info-item">
                <span>Full Name</span>
                <strong>Dr. Rahul Sharma</strong>
              </div>

              <div className="academia-info-item">
                <span>Designation</span>
                <strong>Associate Professor</strong>
              </div>

              <div className="academia-info-item">
                <span>Department</span>
                <strong>Computer Science & Engineering</strong>
              </div>

              <div className="academia-info-item">
                <span>Institution</span>
                <strong>IIT (ISM) Dhanbad</strong>
              </div>

              <div className="academia-info-item">
                <span>Email</span>
                <strong>rahul.sharma@institution.edu</strong>
              </div>

              <div className="academia-info-item">
                <span>Experience</span>
                <strong>12 Years</strong>
              </div>

            </div>

          </div>


          {/* Expertise */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  EXPERTISE
                </p>

                <h2>Areas of Specialization</h2>
              </div>
            </div>

            <div className="academia-tag-list">

              <span>Artificial Intelligence</span>
              <span>Machine Learning</span>
              <span>Data Science</span>
              <span>Healthcare Technology</span>
              <span>Deep Learning</span>
              <span>Natural Language Processing</span>

            </div>

          </div>


          {/* Research */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  RESEARCH
                </p>

                <h2>Research Profile</h2>
              </div>

              <button className="academia-text-button">
                Manage →
              </button>
            </div>

            <div className="academia-profile-stats">

              <div>
                <strong>24</strong>
                <span>Publications</span>
              </div>

              <div>
                <strong>08</strong>
                <span>Research Projects</span>
              </div>

              <div>
                <strong>12</strong>
                <span>Collaborations</span>
              </div>

            </div>

            <div className="academia-research-tags">

              <div>
                <span>Current Focus</span>
                <strong>AI in Healthcare</strong>
              </div>

              <div>
                <span>Research Interests</span>
                <strong>Intelligent Systems & Data Analytics</strong>
              </div>

            </div>

          </div>


          {/* Industry Interests */}
          <div className="academia-card">

            <div className="academia-card-header">
              <div>
                <p className="academia-card-label">
                  INDUSTRY ENGAGEMENT
                </p>

                <h2>Collaboration Interests</h2>
              </div>
            </div>

            <div className="academia-interest-list">

              <div className="academia-interest-item">
                <div>
                  <strong>Industry Projects</strong>
                  <span>
                    Interested in real-world student and faculty projects.
                  </span>
                </div>

                <span className="academia-interest-badge">
                  Active
                </span>
              </div>

              <div className="academia-interest-item">
                <div>
                  <strong>Guest Lectures</strong>
                  <span>
                    Technical sessions and knowledge exchange.
                  </span>
                </div>

                <span className="academia-interest-badge">
                  Active
                </span>
              </div>

              <div className="academia-interest-item">
                <div>
                  <strong>Faculty Training</strong>
                  <span>
                    Industry-led training and professional development.
                  </span>
                </div>

                <span className="academia-interest-badge">
                  Active
                </span>
              </div>

            </div>

          </div>

        </section>


        {/* Verification */}
        <section className="academia-card academia-verification-card">

          <div>
            <p className="academia-card-label">
              PROFILE VERIFICATION
            </p>

            <h2>
              Your academic profile is verified.
            </h2>

            <p>
              Verified faculty profiles help institutions and industry
              partners discover relevant expertise for collaborations,
              research and professional programs.
            </p>
          </div>

          <div className="academia-verification-mark">
            ✓
          </div>

        </section>

      </main>

    </div>
  );
}

export default AcademiaProfile;