const express = require("express");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// =========================
// GET CURRENT USER
// =========================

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

// =========================
// UPDATE CURRENT USER
// =========================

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
    } = req.body;

    const user = req.user;

    // Update only fields that were provided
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

    if (skills !== undefined) {
      user.skills = skills;
    }

    if (interests !== undefined) {
      user.interests = interests;
    }

    if (certifications !== undefined) {
      user.certifications = certifications;
    }

    if (projects !== undefined) {
      user.projects = projects;
    }

    // Check profile completion
    user.profileCompleted =
      Boolean(user.name) &&
      Boolean(user.institution) &&
      Boolean(user.department);

    const updatedUser = await user.save();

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
        interests: updatedUser.interests,
        certifications: updatedUser.certifications,
        projects: updatedUser.projects,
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

// =========================
// UPDATE STUDENT SKILLS
// =========================

router.put("/me/skills", protect, authorize("Student"), async (req, res) => {
  try {
    const { skills } = req.body;

    if (!Array.isArray(skills)) {
      return res.status(400).json({
        message: "Skills must be an array.",
      });
    }

    const cleanedSkills = skills
      .filter((skill) => skill.name && skill.name.trim())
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
