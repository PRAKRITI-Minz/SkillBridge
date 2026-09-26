const express = require("express");

const User = require("../models/User");

const router = express.Router();

// =====================================================
// GET PUBLIC PORTFOLIO
// =====================================================

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select(
      "name role institution department bio skills softSkills skillGaps interests certifications projects achievements professionalLinks portfolioVisibility assessmentCompleted assessmentScore",
    );

    if (!user) {
      return res.status(404).json({
        message: "Portfolio not found.",
      });
    }

    // Only student portfolios can be publicly shared.
    if (user.role !== "Student") {
      return res.status(403).json({
        message: "This portfolio is not available publicly.",
      });
    }

    // Respect the student's visibility setting.
    if (user.portfolioVisibility !== "Public") {
      return res.status(403).json({
        message: "This portfolio is private.",
      });
    }

    res.status(200).json({
      portfolio: user,
    });
  } catch (error) {
    console.error("Public portfolio error:", error);

    res.status(500).json({
      message: "Server error while loading portfolio.",
    });
  }
});

module.exports = router;
