import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function IndustryProfile() {
  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">COMPANY PROFILE</p>
            <h1>Industry Profile</h1>
            <p>
              Manage your organization information, hiring preferences and
              industry collaboration details.
            </p>
          </div>

          <button className="industry-view-button">
            Edit Profile →
          </button>
        </header>

        {/* Company Overview */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">ORGANIZATION</p>
              <h2>Company Overview</h2>
            </div>
          </div>

          <div className="industry-profile-overview">
            <div className="industry-company-logo">T</div>

            <div>
              <h2>TechNova Solutions</h2>
              <p>
                Technology and digital solutions company focused on building
                scalable products and developing industry-ready talent.
              </p>

              <div className="industry-profile-tags">
                <span>Information Technology</span>
                <span>Software Development</span>
                <span>Product Engineering</span>
              </div>
            </div>
          </div>
        </section>

        {/* Company Details */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">COMPANY INFORMATION</p>
              <h2>Organization Details</h2>
            </div>
          </div>

          <div className="industry-profile-grid">
            <div className="industry-profile-field">
              <span>Company Name</span>
              <strong>TechNova Solutions</strong>
            </div>

            <div className="industry-profile-field">
              <span>Industry</span>
              <strong>Information Technology</strong>
            </div>

            <div className="industry-profile-field">
              <span>Company Size</span>
              <strong>500–1000 Employees</strong>
            </div>

            <div className="industry-profile-field">
              <span>Founded</span>
              <strong>2018</strong>
            </div>

            <div className="industry-profile-field">
              <span>Headquarters</span>
              <strong>Bengaluru, India</strong>
            </div>

            <div className="industry-profile-field">
              <span>Website</span>
              <strong>technova.example</strong>
            </div>
          </div>
        </section>

        {/* Hiring Preferences */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">RECRUITMENT</p>
              <h2>Hiring Preferences</h2>
            </div>
          </div>

          <div className="industry-profile-grid">
            <div className="industry-profile-field">
              <span>Primary Hiring Roles</span>
              <strong>Software Developer</strong>
            </div>

            <div className="industry-profile-field">
              <span>Experience Level</span>
              <strong>Students & Freshers</strong>
            </div>

            <div className="industry-profile-field">
              <span>Hiring Type</span>
              <strong>Internships & Full-time</strong>
            </div>

            <div className="industry-profile-field">
              <span>Preferred Skills</span>
              <strong>React, Node.js, SQL, DSA</strong>
            </div>
          </div>
        </section>

        {/* Collaboration */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">ACADEMIA × INDUSTRY</p>
              <h2>Collaboration Interests</h2>
            </div>
          </div>

          <div className="industry-collaboration-grid">
            <div className="industry-collaboration-item">
              <span>◆</span>
              <div>
                <strong>Live Projects</strong>
                <p>Collaborate with students on real-world projects.</p>
              </div>
            </div>

            <div className="industry-collaboration-item">
              <span>◇</span>
              <div>
                <strong>Mentorship</strong>
                <p>Provide industry guidance and career mentorship.</p>
              </div>
            </div>

            <div className="industry-collaboration-item">
              <span>◈</span>
              <div>
                <strong>Workshops</strong>
                <p>Conduct technical workshops and skill sessions.</p>
              </div>
            </div>

            <div className="industry-collaboration-item">
              <span>♢</span>
              <div>
                <strong>Research Projects</strong>
                <p>Explore collaborative academic research opportunities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">CONTACT</p>
              <h2>Industry Representative</h2>
            </div>
          </div>

          <div className="industry-profile-grid">
            <div className="industry-profile-field">
              <span>Representative</span>
              <strong>Industry Admin</strong>
            </div>

            <div className="industry-profile-field">
              <span>Role</span>
              <strong>Talent Acquisition</strong>
            </div>

            <div className="industry-profile-field">
              <span>Email</span>
              <strong>admin@technova.example</strong>
            </div>

            <div className="industry-profile-field">
              <span>Phone</span>
              <strong>+91 98765 43210</strong>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default IndustryProfile;