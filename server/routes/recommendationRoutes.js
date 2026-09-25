const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Opportunity = require("../models/Opportunity");

const { protect, authorize } = require("../middleware/authMiddleware");

const { calculateSkillGap } = require("../utils/skillMatcher");

// ==========================================
// GET RECOMMENDED OPPORTUNITIES FOR STUDENT
// ==========================================

router.get("/student", protect, authorize("Student"), async (req, res) => {
  try {
    // Get logged-in student's skills
    const student = await User.findById(req.user._id).select(
      "skills interests",
    );

    // Get all currently open opportunities
    const opportunities = await Opportunity.find({
      status: "Open",
    }).sort({
      createdAt: -1,
    });

    // Calculate match for every opportunity
    const recommendations = opportunities.map((opportunity) => {
      const result = calculateSkillGap(
        student.skills || [],
        opportunity.skillsRequired || [],
      );

      return {
        opportunity: {
          _id: opportunity._id,
          title: opportunity.title,
          organization: opportunity.organization,
          description: opportunity.description,
          type: opportunity.type,
          skillsRequired: opportunity.skillsRequired,
          duration: opportunity.duration,
          mode: opportunity.mode,
          location: opportunity.location,
          deadline: opportunity.deadline,
          stipend: opportunity.stipend,
        },

        matchPercentage: result.matchPercentage,

        matchedSkills: result.matchedSkills,

        missingSkills: result.missingSkills,
      };
    });

    // Highest match first
    recommendations.sort((a, b) => b.matchPercentage - a.matchPercentage);

    res.status(200).json({
      studentSkills: student.skills || [],
      recommendations,
    });
  } catch (error) {
    console.error("Recommendation error:", error.message);

    res.status(500).json({
      message: "Failed to generate recommendations.",
    });
  }
});

module.exports = router;
