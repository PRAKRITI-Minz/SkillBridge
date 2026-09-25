import { useEffect, useState } from "react";
import StudentSidebar from "./StudentSidebar";
import "./StudentDashboard.css";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Beginner");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load skills."
          );
        }

        setSkills(data.user.skills || []);
      } catch (err) {
        console.error("Skills fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const saveSkills = async (updatedSkills) => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/users/me/skills",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            skills: updatedSkills,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save skills."
        );
      }

      setSkills(data.skills || updatedSkills);

      setMessage("Skills updated successfully.");
    } catch (err) {
      console.error("Skills save error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = async () => {
    const trimmedName = skillName.trim();

    if (!trimmedName) {
      setError("Please enter a skill name.");
      return;
    }

    const alreadyExists = skills.some(
      (skill) =>
        skill.name.toLowerCase() ===
        trimmedName.toLowerCase()
    );

    if (alreadyExists) {
      setError("This skill is already in your profile.");
      return;
    }

    const updatedSkills = [
      ...skills,
      {
        name: trimmedName,
        level: skillLevel,
      },
    ];

    await saveSkills(updatedSkills);

    setSkillName("");
    setSkillLevel("Beginner");
  };

  const handleRemoveSkill = async (skillNameToRemove) => {
    const updatedSkills = skills.filter(
      (skill) =>
        skill.name !== skillNameToRemove
    );

    await saveSkills(updatedSkills);
  };
  return (
    <div className="student-dashboard">

      <StudentSidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="student-main">

        {/* ================= HEADER ================= */}

        <header className="student-header">

          <div>
            <p className="student-eyebrow">
              SKILLS & ASSESSMENT
            </p>

            <h1>
              Build your <span>skill profile.</span>
            </h1>

            <p className="student-header-description">
              Assess your abilities, identify skill gaps and
              understand what you need to become industry-ready.
            </p>
          </div>

        </header>


        {/* ================= SKILL SUMMARY ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL OVERVIEW
              </p>

              <h2>
                Your current proficiency
              </h2>
            </div>

            <button className="student-action">
              Take Assessment →
            </button>

          </div>


          <div className="student-stats">

  <div className="student-stat-card">
    <span>TOTAL SKILLS</span>
    <strong>{skills.length}</strong>
    <small>Added to your profile</small>
  </div>

  <div className="student-stat-card">
    <span>ADVANCED / EXPERT</span>
    <strong>
      {
        skills.filter(
          (skill) =>
            skill.level === "Advanced" ||
            skill.level === "Expert"
        ).length
      }
    </strong>
    <small>Strong proficiency</small>
  </div>

  <div className="student-stat-card">
    <span>INTERMEDIATE</span>
    <strong>
      {
        skills.filter(
          (skill) =>
            skill.level === "Intermediate"
        ).length
      }
    </strong>
    <small>Developing proficiency</small>
  </div>

  <div className="student-stat-card">
    <span>BEGINNER</span>
    <strong>
      {
        skills.filter(
          (skill) =>
            skill.level === "Beginner"
        ).length
      }
    </strong>
    <small>Skills to develop</small>
  </div>

</div>

        </section>

        {/* ================= ADD SKILL ================= */}

<section className="student-section">

  <div className="student-section-heading">

    <div>
      <p className="student-label">
        UPDATE PROFILE
      </p>

      <h2>
        Add a skill
      </h2>
    </div>

  </div>


  <div className="student-assessment-card">

    <div style={{ flex: 1 }}>

      <p className="student-label">
        SKILL PROFILE
      </p>

      <h2>
        Tell SkillBridge what you know
      </h2>

      <p>
        Add your current skills and proficiency level.
        These skills will be used to calculate opportunity
        matches and identify skill gaps.
      </p>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >

        <input
          type="text"
          placeholder="e.g. JavaScript"
          value={skillName}
          onChange={(e) =>
            setSkillName(e.target.value)
          }
          style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)",
            color: "inherit",
            minWidth: "220px",
          }}
        />


        <select
          value={skillLevel}
          onChange={(e) =>
            setSkillLevel(e.target.value)
          }
          style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)",
            color: "inherit",
          }}
        >

          <option value="Beginner">
            Beginner
          </option>

          <option value="Intermediate">
            Intermediate
          </option>

          <option value="Advanced">
            Advanced
          </option>

          <option value="Expert">
            Expert
          </option>

        </select>


        <button
          onClick={handleAddSkill}
          disabled={saving}
        >
          {saving
            ? "Saving..."
            : "Add Skill →"}
        </button>

      </div>


      {message && (
        <p style={{ marginTop: "12px" }}>
          ✓ {message}
        </p>
      )}

      {error && (
        <p style={{ marginTop: "12px" }}>
          {error}
        </p>
      )}

    </div>

  </div>

</section>        

      {/* ================= YOUR REAL SKILLS ================= */}

<section className="student-section">

  <div className="student-section-heading">

    <div>

      <p className="student-label">
        YOUR PROFILE
      </p>

      <h2>
        Skills stored in SkillBridge
      </h2>

    </div>

  </div>


  {loading ? (

    <p>
      Loading your skills...
    </p>

  ) : skills.length === 0 ? (

    <div className="student-gap-card">

      <strong>
        No skills added yet.
      </strong>

      <p>
        Add your first skill above to start
        receiving personalized recommendations.
      </p>

    </div>

  ) : (

    <div className="student-skill-grid">

      {skills.map((skill) => {

        const proficiency =
          skill.level === "Expert"
            ? 100
            : skill.level === "Advanced"
            ? 80
            : skill.level === "Intermediate"
            ? 60
            : 30;

        return (
          <div
            className="student-skill-card"
            key={skill.name}
          >

            <div className="student-skill-top">

              <h3>
                {skill.name}
              </h3>

              <span>
                {skill.level}
              </span>

            </div>


            <div className="student-progress">

              <div
                className="student-progress-fill"
                style={{
                  width: `${proficiency}%`,
                }}
              ></div>

            </div>


            <small>
              {proficiency}% proficiency
            </small>


            <button
              onClick={() =>
                handleRemoveSkill(skill.name)
              }
              disabled={saving}
              style={{
                marginTop: "10px",
              }}
            >
              Remove
            </button>

          </div>
        );

      })}

    </div>

  )}

</section>

        {/* ================= TECHNICAL SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                TECHNICAL SKILLS
              </p>

              <h2>
                Programming & development
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>C++</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <small>
                82% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>JavaScript</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "80%" }}
                ></div>
              </div>

              <small>
                80% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>React</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <small>
                82% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Node.js</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "61%" }}
                ></div>
              </div>

              <small>
                61% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= DATA & DATABASE ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                DATA & DATABASE
              </p>

              <h2>
                Data management skills
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>SQL</h3>
                <span>Needs Improvement</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "45%" }}
                ></div>
              </div>

              <small>
                45% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>MongoDB</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "58%" }}
                ></div>
              </div>

              <small>
                58% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= DSA ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                COMPUTER SCIENCE
              </p>

              <h2>
                Problem solving & DSA
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Data Structures</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "65%" }}
                ></div>
              </div>

              <small>
                65% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Algorithms</h3>
                <span>Developing</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "60%" }}
                ></div>
              </div>

              <small>
                60% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= SOFT SKILLS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                PROFESSIONAL SKILLS
              </p>

              <h2>
                Communication & collaboration
              </h2>
            </div>

          </div>


          <div className="student-skill-grid">

            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Communication</h3>
                <span>Good</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "70%" }}
                ></div>
              </div>

              <small>
                70% proficiency
              </small>

            </div>


            <div className="student-skill-card">

              <div className="student-skill-top">
                <h3>Teamwork</h3>
                <span>Strong</span>
              </div>

              <div className="student-progress">
                <div
                  className="student-progress-fill"
                  style={{ width: "78%" }}
                ></div>
              </div>

              <small>
                78% proficiency
              </small>

            </div>

          </div>

        </section>


        {/* ================= SKILL GAPS ================= */}

        <section className="student-section">

          <div className="student-section-heading">

            <div>
              <p className="student-label">
                SKILL GAPS
              </p>

              <h2>
                Skills you should improve
              </h2>
            </div>

          </div>


          <div className="student-gap-grid">

            <div className="student-gap-card">
              <strong>SQL</strong>
              <span>High Priority</span>
              <p>
                Improve database querying and data management
                fundamentals.
              </p>
            </div>


            <div className="student-gap-card">
              <strong>System Design</strong>
              <span>High Priority</span>
              <p>
                Develop understanding of scalable software
                architecture and system components.
              </p>
            </div>


            <div className="student-gap-card">
              <strong>Node.js</strong>
              <span>Medium Priority</span>
              <p>
                Strengthen backend development and API building
                skills.
              </p>
            </div>

          </div>

        </section>


        {/* ================= ASSESSMENT CTA ================= */}

        <section className="student-section">

          <div className="student-assessment-card">

            <div>

              <p className="student-label">
                READY TO UPDATE YOUR PROFILE?
              </p>

              <h2>
                Take a skill assessment
              </h2>

              <p>
                Answer a short set of questions and SkillBridge
                will help identify your strengths and areas
                where you can improve.
              </p>

            </div>

            <button>
              Start Assessment →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Skills;