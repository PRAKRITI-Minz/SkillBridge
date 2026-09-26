const express = require("express");

const User = require("../models/User");
const Opportunity = require("../models/Opportunity");
const Assessment = require("../models/Assessment");

const { protect, authorize } = require("../middleware/authMiddleware");

const { generateSkillGapAnalysis } = require("../services/aiService");

const router = express.Router();

/*
  Only students can use the current AI
  skill-gap analysis feature.
*/
router.use(protect, authorize("Student"));

/*
  Normalize a skill so comparisons work for:
  "React"
  "react"
  " React "
  and skill objects like:
  { name: "React", level: "Advanced" }
*/
function normalizeSkill(skill) {
  if (typeof skill === "string") {
    return skill.toLowerCase().trim();
  }

  if (skill && typeof skill.name === "string") {
    return skill.name.toLowerCase().trim();
  }

  return "";
}

/*
  Calculate the actual match percentage.

  IMPORTANT:
  AI does NOT decide this percentage.
*/
function calculateMatch(studentSkills, requiredSkills) {
  const studentSet = new Set(studentSkills.map(normalizeSkill).filter(Boolean));

  const matchedSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((skill) => {
    const normalized = normalizeSkill(skill);

    if (!normalized) {
      return;
    }

    if (studentSet.has(normalized)) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const matchPercentage =
    requiredSkills.length > 0
      ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
      : 0;

  return {
    matchedSkills,
    missingSkills,
    matchPercentage,
  };
}

/*
  GET
  /api/ai/skill-gap-analysis/:opportunityId
*/
router.get("/skill-gap-analysis/:opportunityId", async (req, res) => {
  try {
    const [student, opportunity, assessment] = await Promise.all([
      User.findById(req.user._id).select(
        "name institution department skills softSkills interests",
      ),

      Opportunity.findById(req.params.opportunityId),

      Assessment.findOne({
        student: req.user._id,
      })
        .sort({
          completedAt: -1,
        })
        .select(
          "overallScore technicalScore professionalScore aptitudeScore completedAt",
        ),
    ]);

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found.",
      });
    }

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found.",
      });
    }

    const studentSkills = Array.isArray(student.skills) ? student.skills : [];

    const requiredSkills = Array.isArray(opportunity.skillsRequired)
      ? opportunity.skillsRequired
      : [];

    /*
        Calculate deterministic match.
      */
    const { matchedSkills, missingSkills, matchPercentage } = calculateMatch(
      studentSkills,
      requiredSkills,
    );

    /*
        Ask AI to explain the result.
      */
    const aiAnalysis = await generateSkillGapAnalysis({
      student,
      opportunity,
      matchPercentage,
      matchedSkills,
      missingSkills,
      assessment,
    });

    return res.json({
      opportunity: {
        id: opportunity._id,
        title: opportunity.title,
        organization: opportunity.organization,
        type: opportunity.type,
        description: opportunity.description,
        skillsRequired: opportunity.skillsRequired,
      },

      match: {
        percentage: matchPercentage,
        matchedSkills,
        missingSkills,
      },

      assessment: assessment
        ? {
            overallScore: assessment.overallScore,
            technicalScore: assessment.technicalScore,
            professionalScore: assessment.professionalScore,
            aptitudeScore: assessment.aptitudeScore,
            completedAt: assessment.completedAt,
          }
        : null,

      aiAnalysis,
    });
  } catch (error) {
    console.error("AI skill-gap analysis error:", error);

    /*
        API key/configuration errors.
      */
    if (error.message?.includes("OPENAI_API_KEY")) {
      return res.status(503).json({
        message: "AI service is not configured correctly.",
      });
    }

    /*
        Invalid OpenAI API key.
      */
    if (error.status === 401) {
      return res.status(503).json({
        message: "OpenAI API authentication failed.",
      });
    }

    return res.status(500).json({
      message: "Failed to generate AI skill-gap analysis.",
    });
  }
});

module.exports = router;
