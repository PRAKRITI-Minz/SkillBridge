import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../../App.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">
        <div className="logo">
          <div className="logo-mark">◆</div>
          <span>SkillBridge</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <Link to="/student/dashboard">For Students</Link>
          <Link to="/industry/dashboard">For Industry</Link>
          <Link to="/academia/dashboard">For Academia</Link>
          <Link to="/institution/dashboard">For Institution</Link>
        </div>

        <button
          className="nav-button"
          onClick={() => navigate("/role-selection")}
        >
          Get Started
        </button>
      </nav>


      {/* ================= LANDING PAGE ================= */}

      <main id="home" className="hero">

        {/* LEFT SIDE */}

        <div className="hero-content">

          <p className="eyebrow">
            ACADEMIA × INDUSTRY
          </p>

          <h1>
            Bridging Academia
            <br />
            and Industry
            <br />
            for a <span>Skilled</span>
            <br />
            <span>Tomorrow.</span>
          </h1>

          <p className="hero-description">
            An integrated platform to connect students, academia and
            industry through skill mapping, real-world opportunities
            and meaningful collaboration.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => navigate("/role-selection")}
            >
              Get Started <span>→</span>
            </button>

            <button className="secondary-button">
              <span className="play">▶</span>
              Watch Demo
            </button>

          </div>

        </div>


        {/* ================= RIGHT SIDE ORBIT ================= */}

        <div className="hero-visual">

          <div className="glow"></div>

          {/* Orbital rings */}
          <div className="orbit orbit-horizontal"></div>
          <div className="orbit orbit-vertical"></div>
          <div className="orbit orbit-outer"></div>

          {/* Center */}
          <div className="center-circle">
            <div className="center-icon">◆</div>
          </div>


          {/* ================= STUDENTS - TOP ================= */}

          <div className="connection student">

            <div className="connection-icon">
              🎓
            </div>

            <div className="connection-text">
              <strong>Students</strong>
              <small>Learn &amp; Grow</small>
            </div>

          </div>


          {/* ================= INDUSTRY - RIGHT ================= */}

          <div className="connection industry">

            <div className="connection-icon">
              ▣
            </div>

            <div className="connection-text">
              <strong>Industry</strong>
              <small>Hire &amp; Collaborate</small>
            </div>

          </div>


          {/* ================= ACADEMIA - BOTTOM ================= */}

          <div className="connection academia">

            <div className="connection-icon">
              ♜
            </div>

            <div className="connection-text">
              <strong>Academia</strong>
              <small>Research &amp; Innovate</small>
            </div>

          </div>


          {/* ================= INSTITUTION - LEFT ================= */}

          <div className="connection institution">

            <div className="connection-icon">
              🏛
            </div>

            <div className="connection-text">
              <strong>Institution</strong>
              <small>Monitor &amp; Grow</small>
            </div>

          </div>

        </div>

      </main>


      {/* =====================================================
          FOUR ROLE CARDS
          ===================================================== */}

      <section className="roles-section" id="about">

        <p className="eyebrow">
          ONE PLATFORM
        </p>

        <h2>
          Skills. Opportunities.
          <br />
          <span>Possibilities.</span>
        </h2>

        <p className="section-description">
          SkillBridge brings students, industries, academicians and
          institutions together on one intelligent collaboration platform.
        </p>


        <div className="role-cards">

          {/* STUDENT */}

          <div className="role-card">

            <div className="role-icon">
              🎓
            </div>

            <h3>Students</h3>

            <p>
              Learn new skills, discover internships and jobs,
              build your digital portfolio and grow your career.
            </p>

            <div className="role-features">
              <span>Skill Assessment</span>
              <span>Skill Gap Analysis</span>
              <span>Internships &amp; Jobs</span>
              <span>Learning Roadmap</span>
              <span>Digital Portfolio</span>
            </div>

            {/* FIXED STUDENT BUTTON */}
            <button
              className="role-button"
              onClick={() => navigate("/student/dashboard")}
            >
              Explore as Student →
            </button>

          </div>


          {/* INDUSTRY */}

          <div className="role-card">

            <div className="role-icon">
              ▣
            </div>

            <h3>Industry</h3>

            <p>
              Find skilled candidates, post opportunities,
              provide learning programs and collaborate with academia.
            </p>

            <div className="role-features">
              <span>Post Opportunities</span>
              <span>Candidate Matching</span>
              <span>Recruitment Management</span>
              <span>Learning Programs</span>
              <span>Industry Challenges</span>
            </div>

            <button className="role-button">
              Explore as Industry →
            </button>

          </div>


          {/* ACADEMIA */}

          <div className="role-card">

            <div className="role-icon">
              ♜
            </div>

            <h3>Academia</h3>

            <p>
              Connect with industry through research, mentorship,
              faculty opportunities, training and innovation.
            </p>

            <div className="role-features">
              <span>Faculty Internships</span>
              <span>FDPs &amp; Training</span>
              <span>Research Projects</span>
              <span>Mentorship</span>
              <span>Industry Collaboration</span>
            </div>

            <button className="role-button">
              Explore as Academia →
            </button>

          </div>


          {/* INSTITUTION */}

          <div className="role-card">

            <div className="role-icon">
              🏛
            </div>

            <h3>Institution</h3>

            <p>
              Monitor student development, internships and placement
              progress with analytics and institutional insights.
            </p>

            <div className="role-features">
              <span>Student Analytics</span>
              <span>Skill Gap Analysis</span>
              <span>Placement Analytics</span>
              <span>Industry Partners</span>
              <span>Reports &amp; Insights</span>
            </div>

            <button className="role-button">
              Explore as Institution →
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          SKILL DEVELOPMENT
          ===================================================== */}

      <section className="platform-section" id="features">

        <div className="section-heading">

          <p className="eyebrow">
            SKILL DEVELOPMENT
          </p>

          <h2>
            Turn skills into
            <span> opportunities.</span>
          </h2>

          <p>
            Understand your current capabilities, identify industry
            skill gaps and build a personalized path toward your goals.
          </p>

        </div>


        <div className="feature-grid">

          <div className="feature-box">
            <div className="feature-number">01</div>
            <h3>Skill Assessment</h3>
            <p>
              Technical, soft-skill, questionnaire and aptitude
              assessments to understand student capabilities.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">02</div>
            <h3>Skill Profiling</h3>
            <p>
              Generate a detailed skill profile showing strengths,
              weaknesses and industry-relevant skill gaps.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">03</div>
            <h3>Skill Mapping</h3>
            <p>
              Map existing skills against career paths, job roles
              and current industry requirements.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">04</div>
            <h3>Learning Roadmap</h3>
            <p>
              Receive personalized recommendations for courses,
              certifications and industry-relevant training.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          INTERNSHIP & PLACEMENT
          ===================================================== */}

      <section className="platform-section alternate">

        <div className="section-heading">

          <p className="eyebrow">
            INTERNSHIP &amp; PLACEMENT
          </p>

          <h2>
            From preparation
            <span> to placement.</span>
          </h2>

          <p>
            One centralized system for discovering opportunities,
            applying, matching and tracking career progress.
          </p>

        </div>


        <div className="feature-grid">

          <div className="feature-box">
            <div className="feature-number">01</div>
            <h3>Opportunity Discovery</h3>
            <p>
              Search internships, apprenticeships, projects and
              entry-level jobs based on skills and interests.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">02</div>
            <h3>Smart Matching</h3>
            <p>
              Match students with opportunities according to
              skills, qualifications, eligibility and career interests.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">03</div>
            <h3>Application Tracker</h3>
            <p>
              Track applications through stages such as applied,
              shortlisted, interview and selected.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-number">04</div>
            <h3>Recruitment Management</h3>
            <p>
              Industries can shortlist candidates, manage applications
              and monitor recruitment outcomes.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          INDUSTRY LEARNING
          ===================================================== */}

      <section className="platform-section">

        <div className="section-heading">

          <p className="eyebrow">
            INDUSTRY LEARNING
          </p>

          <h2>
            Learn what the
            <span> industry needs.</span>
          </h2>

          <p>
            Companies can help students acquire relevant skills
            before they apply for opportunities.
          </p>

        </div>


        <div className="learning-row">

          <div className="learning-card">
            <span>01</span>
            <h3>Certification Courses</h3>
            <p>
              Industry-relevant certification programs.
            </p>
          </div>

          <div className="learning-card">
            <span>02</span>
            <h3>Workshops</h3>
            <p>
              Practical workshops led by industry professionals.
            </p>
          </div>

          <div className="learning-card">
            <span>03</span>
            <h3>Mentorship</h3>
            <p>
              Connect learners with experienced professionals.
            </p>
          </div>

          <div className="learning-card">
            <span>04</span>
            <h3>Bootcamps</h3>
            <p>
              Intensive programs focused on in-demand skills.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          ACADEMIA + COLLABORATION
          ===================================================== */}

      <section className="platform-section alternate">

        <div className="section-heading">

          <p className="eyebrow">
            ACADEMIA × INDUSTRY
          </p>

          <h2>
            Collaboration beyond
            <span> classrooms.</span>
          </h2>

          <p>
            Create meaningful connections between academicians,
            researchers, students and industry professionals.
          </p>

        </div>


        <div className="collaboration-grid">

          <div className="collaboration-box">
            <h3>Faculty Opportunities</h3>

            <ul>
              <li>Faculty Internships</li>
              <li>Industrial Training</li>
              <li>Faculty Development Programs</li>
              <li>Consultancy Opportunities</li>
            </ul>
          </div>


          <div className="collaboration-box">
            <h3>Research &amp; Innovation</h3>

            <ul>
              <li>Collaborative Research</li>
              <li>Innovation Challenges</li>
              <li>Live Industry Projects</li>
              <li>Industry Research Partnerships</li>
            </ul>
          </div>


          <div className="collaboration-box">
            <h3>Engagement</h3>

            <ul>
              <li>Industry Mentorship</li>
              <li>Guest Lectures</li>
              <li>Workshops</li>
              <li>Knowledge Sharing</li>
            </ul>
          </div>

        </div>

      </section>


      {/* =====================================================
          DIGITAL PORTFOLIO
          ===================================================== */}

      <section className="portfolio-section">

        <div className="portfolio-content">

          <p className="eyebrow">
            DIGITAL PORTFOLIO
          </p>

          <h2>
            Your skills.
            <br />
            Your <span>story.</span>
          </h2>

          <p>
            Maintain a verified digital portfolio containing your
            skills, certifications, projects, internships and achievements.
          </p>

          <div className="portfolio-tags">
            <span>Verified Skills</span>
            <span>Certifications</span>
            <span>Projects</span>
            <span>Internships</span>
            <span>Achievements</span>
          </div>

        </div>

      </section>


      {/* =====================================================
          INSTITUTION ANALYTICS
          ===================================================== */}

      <section className="platform-section">

        <div className="section-heading">

          <p className="eyebrow">
            INSTITUTION ANALYTICS
          </p>

          <h2>
            Data-driven
            <span> institutional decisions.</span>
          </h2>

          <p>
            Institutions can monitor student skill development,
            internship participation, placement readiness and
            industry demand.
          </p>

        </div>


        <div className="analytics-grid">

          <div className="analytics-card">
            <strong>Student Analytics</strong>
            <span>Skill development &amp; readiness</span>
          </div>

          <div className="analytics-card">
            <strong>Placement Analytics</strong>
            <span>Applications &amp; recruitment outcomes</span>
          </div>

          <div className="analytics-card">
            <strong>Skill Demand</strong>
            <span>Industry demand trends</span>
          </div>

          <div className="analytics-card">
            <strong>Institution Reports</strong>
            <span>Data-driven insights &amp; reporting</span>
          </div>

        </div>

      </section>


      {/* =====================================================
          PLATFORM FEATURES
          ===================================================== */}

      <section className="platform-features">

        <p className="eyebrow">
          BUILT FOR THE ECOSYSTEM
        </p>

        <h2>
          Everything connected.
          <br />
          <span>One SkillBridge.</span>
        </h2>


        <div className="platform-feature-list">

          <div>
            <h3>Role-Based Access</h3>
            <p>
              Dedicated experiences for students, industry,
              academia and institutions.
            </p>
          </div>

          <div>
            <h3>Secure Documents</h3>
            <p>
              Manage resumes, certificates, reports and
              academic records securely.
            </p>
          </div>

          <div>
            <h3>Collaboration</h3>
            <p>
              Mentorship, live projects, workshops, research
              partnerships and innovation challenges.
            </p>
          </div>

          <div>
            <h3>Platform Integrations</h3>
            <p>
              Connect learning platforms, certification providers
              and institutional databases.
            </p>
          </div>

          <div>
            <h3>Intelligent Recommendations</h3>
            <p>
              Recommend relevant opportunities, learning programs
              and career paths based on user profiles.
            </p>
          </div>

          <div>
            <h3>Analytics &amp; Reporting</h3>
            <p>
              Comprehensive insights for institutions, industries
              and other stakeholders.
            </p>
          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-logo">
          <div className="logo-mark">◆</div>
          <span>SkillBridge</span>
        </div>

        <p>
          Bridging Academia and Industry for a Skilled Tomorrow.
        </p>

      </footer>

    </div>
  );
}

export default LandingPage;