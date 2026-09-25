import { useEffect, useState } from "react";
import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function CandidateMatching() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All Branches");
  const [sortBy, setSortBy] = useState("Match: Highest");
  const [updatingId, setUpdatingId] = useState(null);
const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/applications/received",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch candidates"
        );
      }

      const formattedCandidates = data.applications.map(
        (application) => {
          const student = application.student;
          const opportunity = application.opportunity;

          const studentSkills = student?.skills || [];
          const requiredSkills =
            opportunity?.skillsRequired || [];

          const studentSkillNames = studentSkills.map(
            (skill) =>
              skill.name.toLowerCase().trim()
          );

          const matchedSkills =
            requiredSkills.filter((skill) =>
              studentSkillNames.includes(
                skill.toLowerCase().trim()
              )
            );

          const missingSkills =
            requiredSkills.filter(
              (skill) =>
                !studentSkillNames.includes(
                  skill.toLowerCase().trim()
                )
            );

          const matchPercentage =
            requiredSkills.length > 0
              ? Math.round(
                  (matchedSkills.length /
                    requiredSkills.length) *
                    100
                )
              : 0;

          return {
            id: application._id,

            name:
              student?.name ||
              "Unknown Student",

            branch:
              student?.department ||
              "N/A",

            cgpa:
              student?.cgpa ||
              "N/A",

            match: matchPercentage,

            skills:
              studentSkills
                .map((skill) => skill.name)
                .join(", ") ||
              "No skills added",

            strengths:
              matchedSkills.join(", ") ||
              "No direct match",

            gap:
              missingSkills.join(", ") ||
              "No major skill gap",

            availability:
              application.status,

            status:
              application.status,

            opportunity:
              opportunity?.title ||
              "Opportunity",

            applicationId:
              application._id,

            avatar:
              student?.name
                ?.charAt(0)
                ?.toUpperCase() || "?",
          };
        }
      );

      setCandidates(formattedCandidates);
    } catch (error) {
      console.error(
        "Candidate matching error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const handleShortlist = async (
    applicationId
  ) => {
    try {
      setUpdatingId(applicationId);

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/applications/${applicationId}/status`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            status: "Shortlisted",
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to shortlist candidate"
        );
      }

      setCandidates((prev) =>
        prev.map((candidate) =>
          candidate.applicationId ===
          applicationId
            ? {
                ...candidate,

                status:
                  "Shortlisted",

                availability:
                  "Shortlisted",
              }
            : candidate
        )
      );
    } catch (error) {
      console.error(
        "Shortlist error:",
        error
      );

      alert(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCandidates =
    candidates
      .filter((candidate) => {
        const matchesSearch =
          candidate.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          candidate.skills
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesBranch =
          branchFilter ===
            "All Branches" ||
          candidate.branch ===
            branchFilter;

        return (
          matchesSearch &&
          matchesBranch
        );
      })
      .sort((a, b) => {
        if (
          sortBy ===
          "Match: Highest"
        ) {
          return b.match - a.match;
        }

        if (
          sortBy ===
          "Match: Lowest"
        ) {
          return a.match - b.match;
        }

        if (
          sortBy ===
          "CGPA: Highest"
        ) {
          return (
            Number(b.cgpa || 0) -
            Number(a.cgpa || 0)
          );
        }

        return 0;
      });

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">

        {/* Header */}
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">
              TALENT DISCOVERY
            </p>

            <h1>
              Candidate Matching
            </h1>

            <p>
              Find students and candidates
              whose skills, qualifications
              and career profiles match
              your hiring requirements.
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
              <p className="industry-card-label">
                MATCHING REQUIREMENT
              </p>

              <h2>
                Software Development Intern
              </h2>
            </div>

            <span className="industry-status active">
              Active
            </span>

          </div>

          <div className="industry-requirement-grid">

            <div>
              <span>
                Required Skills
              </span>

              <strong>
                React · JavaScript · HTML · CSS · Git
              </strong>
            </div>

            <div>
              <span>
                Minimum CGPA
              </span>

              <strong>
                7.50
              </strong>
            </div>

            <div>
              <span>
                Eligible Branches
              </span>

              <strong>
                CSE · IT · ECE
              </strong>
            </div>

            <div>
              <span>
                Experience
              </span>

              <strong>
                Students / Freshers
              </strong>
            </div>

          </div>
        </section>

        {/* Matching Stats */}
        <section className="industry-stats">

          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◯
            </span>

            <div>
              <p>
                Profiles Analyzed
              </p>

              <h2>
                {candidates.length}
              </h2>

              <small>
                Applications received
              </small>
            </div>

          </div>

          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◇
            </span>

            <div>
              <p>
                Matching Profiles
              </p>

              <h2>
                {
                  candidates.filter(
                    (candidate) =>
                      candidate.match > 0
                  ).length
                }
              </h2>

              <small>
                With at least one skill match
              </small>
            </div>

          </div>

          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ◆
            </span>

            <div>
              <p>
                Strong Matches
              </p>

              <h2>
                {
                  candidates.filter(
                    (candidate) =>
                      candidate.match >= 85
                  ).length
                }
              </h2>

              <small>
                Above 85% match
              </small>
            </div>

          </div>

          <div className="industry-stat-card">

            <span className="industry-stat-icon">
              ♢
            </span>

            <div>
              <p>
                Shortlisted
              </p>

              <h2>
                {
                  candidates.filter(
                    (candidate) =>
                      candidate.status ===
                        "Shortlisted" ||
                      candidate.status ===
                        "Interview" ||
                      candidate.status ===
                        "Selected"
                  ).length
                }
              </h2>

              <small>
                In hiring pipeline
              </small>
            </div>

          </div>

        </section>

        {/* Filters */}
        <section className="industry-card">

          <div className="industry-card-header">

            <div>
              <p className="industry-card-label">
                SMART MATCHING
              </p>

              <h2>
                Recommended Candidates
              </h2>
            </div>

            <button className="industry-view-button">
              Adjust Criteria ↓
            </button>

          </div>

          <div className="industry-filter-row">

            <input
              type="text"
              placeholder="Search by name or skill..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select
              value={branchFilter}
              onChange={(e) =>
                setBranchFilter(
                  e.target.value
                )
              }
            >
              <option>
                All Branches
              </option>

              <option>CSE</option>
              <option>IT</option>
              <option>ECE</option>
              <option>EEE</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value
                )
              }
            >
              <option>
                Match: Highest
              </option>

              <option>
                Match: Lowest
              </option>

              <option>
                CGPA: Highest
              </option>
            </select>

          </div>

          {/* Candidate Cards */}
          <div className="industry-matching-list">

            {loading ? (
              <p>
                Loading candidates...
              </p>
            ) : filteredCandidates.length ===
              0 ? (
              <p>
                No matching candidates found.
              </p>
            ) : (
              filteredCandidates.map(
                (candidate) => (

                  <div
                    className="industry-matching-card"
                    key={candidate.id}
                  >

                    <div className="industry-matching-top">

                      <div className="industry-candidate-avatar">
                        {candidate.avatar}
                      </div>

                      <div className="industry-matching-name">

                        <strong>
                          {candidate.name}
                        </strong>

                        <span>
                          {candidate.branch} ·
                          CGPA{" "}
                          {candidate.cgpa}
                        </span>

                      </div>

                      <div className="industry-match-badge">

                        <strong>
                          {candidate.match}%
                        </strong>

                        <span>
                          Match
                        </span>

                      </div>

                    </div>

                    <div className="industry-matching-details">

                      <div>
                        <span>
                          Skills
                        </span>

                        <strong>
                          {candidate.skills}
                        </strong>
                      </div>

                      <div>
                        <span>
                          Strengths
                        </span>

                        <strong>
                          {candidate.strengths}
                        </strong>
                      </div>

                      <div>
                        <span>
                          Skill Gap
                        </span>

                        <strong>
                          {candidate.gap}
                        </strong>
                      </div>

                      <div>
                        <span>
                          Availability
                        </span>

                        <strong>
                          {candidate.availability}
                        </strong>
                      </div>

                    </div>

                    <div className="industry-matching-actions">

                      <button
  className="industry-candidate-button"
  onClick={() =>
    setSelectedCandidate(candidate)
  }
>
  View Profile
</button>

                      <button
  className="industry-candidate-button"
  onClick={() => {
    alert(
      `Match: ${candidate.match}%\n\n` +
      `Matched Skills: ${
        candidate.strengths
      }\n\n` +
      `Skill Gaps: ${
        candidate.gap
      }`
    );
  }}
>
  Match Explanation
</button>

                      <button
                        type="button"
                        className="industry-primary-small-button"
                        onClick={() =>
                          handleShortlist(
                            candidate.applicationId
                          )
                        }
                        disabled={
                          updatingId ===
                            candidate.applicationId ||
                          candidate.status !==
                            "Applied"
                        }
                      >
                        {updatingId ===
                        candidate.applicationId
                          ? "Shortlisting..."
                          : candidate.status ===
                            "Applied"
                          ? "Shortlist →"
                          : `✓ ${candidate.status}`}
                      </button>

                    </div>

                  </div>
                )
              )
            )}

          </div>

        </section>

            {selectedCandidate && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0, 0, 0, 0.65)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "20px",
    }}
    onClick={() => setSelectedCandidate(null)}
  >
    <div
      className="industry-card"
      style={{
        width: "min(600px, 100%)",
        maxHeight: "80vh",
        overflowY: "auto",
        margin: 0,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="industry-card-header">
        <div>
          <p className="industry-card-label">
            CANDIDATE PROFILE
          </p>

          <h2>
            {selectedCandidate.name}
          </h2>
        </div>

        <button
          className="industry-view-button"
          onClick={() =>
            setSelectedCandidate(null)
          }
        >
          ✕ Close
        </button>
      </div>

      <div className="industry-matching-details">
        <div>
          <span>Department</span>
          <strong>
            {selectedCandidate.branch}
          </strong>
        </div>

        <div>
          <span>CGPA</span>
          <strong>
            {selectedCandidate.cgpa}
          </strong>
        </div>

        <div>
          <span>Match Score</span>
          <strong>
            {selectedCandidate.match}%
          </strong>
        </div>

        <div>
          <span>Application Status</span>
          <strong>
            {selectedCandidate.status}
          </strong>
        </div>

        <div>
          <span>Skills</span>
          <strong>
            {selectedCandidate.skills}
          </strong>
        </div>

        <div>
          <span>Matched Skills</span>
          <strong>
            {selectedCandidate.strengths}
          </strong>
        </div>

        <div>
          <span>Skill Gap</span>
          <strong>
            {selectedCandidate.gap}
          </strong>
        </div>

        <div>
          <span>Applied For</span>
          <strong>
            {selectedCandidate.opportunity}
          </strong>
        </div>
      </div>
    </div>
  </div>
)}

        {/* How Matching Works */}
        <section className="industry-card">

          <div className="industry-card-header">

            <div>
              <p className="industry-card-label">
                MATCHING LOGIC
              </p>

              <h2>
                How Candidate Matching Works
              </h2>
            </div>

          </div>

          <div className="industry-matching-steps">

            <div>
              <span>01</span>

              <strong>
                Skill Alignment
              </strong>

              <p>
                Compare required skills
                with verified candidate
                skills.
              </p>
            </div>

            <div>
              <span>02</span>

              <strong>
                Eligibility
              </strong>

              <p>
                Check branch,
                qualification and CGPA
                requirements.
              </p>
            </div>

            <div>
              <span>03</span>

              <strong>
                Profile Strength
              </strong>

              <p>
                Consider projects,
                certifications and
                experience.
              </p>
            </div>

            <div>
              <span>04</span>

              <strong>
                Match Score
              </strong>

              <p>
                Generate an explainable
                compatibility score.
              </p>
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default CandidateMatching;