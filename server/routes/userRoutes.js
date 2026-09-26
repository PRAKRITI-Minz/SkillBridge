const express = require("express");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================================
// GET CURRENT USER
// =====================================================

router.get("/me", protect, async (req, res) => {
  try {
    res.status(200).json({
      user: req.user,
    });
  } catch (error) {
    console.error("Get user error:", error);

    res.status(500).json({
      message: "Server error.",
    });
  }
});

// =====================================================
// UPDATE CURRENT USER
// =====================================================

router.put("/me", protect, async (req, res) => {
  try {
    const {
      name,
      institution,
      department,
      phone,
      bio,
      skills,
      interests,
      certifications,
      projects,
      achievements,
      professionalLinks,
      portfolioVisibility,
    } = req.body;

    const user = req.user;

    // ==========================================
    // BASIC PROFILE
    // ==========================================

    if (name !== undefined) {
      user.name = name;
    }

    if (institution !== undefined) {
      user.institution = institution;
    }

    if (department !== undefined) {
      user.department = department;
    }

    if (phone !== undefined) {
      user.phone = phone;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    // ==========================================
    // SKILLS
    // ==========================================

    if (skills !== undefined) {
      if (!Array.isArray(skills)) {
        return res.status(400).json({
          message: "Skills must be an array.",
        });
      }

      user.skills = skills;
    }

    // ==========================================
    // INTERESTS
    // ==========================================

    if (interests !== undefined) {
      if (!Array.isArray(interests)) {
        return res.status(400).json({
          message: "Interests must be an array.",
        });
      }

      user.interests = interests;
    }

    // ==========================================
    // CERTIFICATIONS
    // ==========================================

    if (certifications !== undefined) {
      if (!Array.isArray(certifications)) {
        return res.status(400).json({
          message: "Certifications must be an array.",
        });
      }

      user.certifications = certifications;
    }

    // ==========================================
    // PROJECTS
    // ==========================================

    if (projects !== undefined) {
      if (!Array.isArray(projects)) {
        return res.status(400).json({
          message: "Projects must be an array.",
        });
      }

      user.projects = projects;
    }

    // ==========================================
    // ACHIEVEMENTS
    // ==========================================

    if (achievements !== undefined) {
      if (!Array.isArray(achievements)) {
        return res.status(400).json({
          message: "Achievements must be an array.",
        });
      }

      user.achievements = achievements;
    }

    // ==========================================
    // PROFESSIONAL LINKS
    // ==========================================

    if (professionalLinks !== undefined) {
      if (
        typeof professionalLinks !== "object" ||
        professionalLinks === null ||
        Array.isArray(professionalLinks)
      ) {
        return res.status(400).json({
          message: "Professional links must be an object.",
        });
      }

      user.professionalLinks = {
        github:
          professionalLinks.github !== undefined
            ? professionalLinks.github
            : user.professionalLinks?.github || "",

        linkedin:
          professionalLinks.linkedin !== undefined
            ? professionalLinks.linkedin
            : user.professionalLinks?.linkedin || "",

        portfolio:
          professionalLinks.portfolio !== undefined
            ? professionalLinks.portfolio
            : user.professionalLinks?.portfolio || "",
      };
    }

    // ==========================================
    // PORTFOLIO VISIBILITY
    // ==========================================

    if (portfolioVisibility !== undefined) {
      if (!["Private", "Public"].includes(portfolioVisibility)) {
        return res.status(400).json({
          message: "Portfolio visibility must be Private or Public.",
        });
      }

      user.portfolioVisibility = portfolioVisibility;
    }

    // ==========================================
    // PROFILE COMPLETION
    // ==========================================

    user.profileCompleted =
      Boolean(user.name) &&
      Boolean(user.institution) &&
      Boolean(user.department);

    // ==========================================
    // SAVE
    // ==========================================

    const updatedUser = await user.save();

    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({
      message: "Profile updated successfully.",

      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,

        institution: updatedUser.institution,
        department: updatedUser.department,
        phone: updatedUser.phone,
        bio: updatedUser.bio,

        skills: updatedUser.skills,
        softSkills: updatedUser.softSkills,
        skillGaps: updatedUser.skillGaps,
        interests: updatedUser.interests,

        certifications: updatedUser.certifications,
        projects: updatedUser.projects,
        achievements: updatedUser.achievements,

        professionalLinks: updatedUser.professionalLinks,

        portfolioVisibility: updatedUser.portfolioVisibility,

        assessmentCompleted: updatedUser.assessmentCompleted,

        assessmentScore: updatedUser.assessmentScore,

        profileCompleted: updatedUser.profileCompleted,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      message: "Server error while updating profile.",
    });
  }
});

// =====================================================
// UPDATE STUDENT SKILLS
// =====================================================

router.put("/me/skills", protect, authorize("Student"), async (req, res) => {
  try {
    const { skills } = req.body;

    if (!Array.isArray(skills)) {
      return res.status(400).json({
        message: "Skills must be an array.",
      });
    }

    const cleanedSkills = skills
      .filter((skill) => skill && skill.name && skill.name.trim())
      .map((skill) => ({
        name: skill.name.trim(),
        level: skill.level || "Beginner",
      }));

    req.user.skills = cleanedSkills;

    const updatedUser = await req.user.save();

    res.status(200).json({
      message: "Skills updated successfully.",
      skills: updatedUser.skills,
    });
  } catch (error) {
    console.error("Update skills error:", error);

    res.status(500).json({
      message: "Server error while updating skills.",
    });
  }
});

module.exports = router;
