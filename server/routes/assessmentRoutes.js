const express = require("express");

const router = express.Router();

const User = require("../models/User");
const Assessment = require("../models/Assessment");

const { protect, authorize } = require("../middleware/authMiddleware");

const LEVEL_ORDER = {
  Beginner: 25,
  Intermediate: 50,
  Advanced: 75,
  Expert: 100,
};

const getLevelFromScore = (score) => {
  if (score >= 90) {
    return "Expert";
  }

  if (score >= 70) {
    return "Advanced";
  }

  if (score >= 40) {
    return "Intermediate";
  }

  return "Beginner";
};

router.post("/", protect, authorize("Student"), async (req, res) => {
  try {
    const { answers } = req.body;

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        message: "Assessment answers are required.",
      });
    }

    const cleanedAnswers = answers.map((answer) => ({
      questionId: answer.questionId,
      category: answer.category,
      type: answer.type,
      skill: answer.skill || "",
      answer: answer.answer,
      score: Number(answer.score) || 0,
    }));

    const technicalAnswers = cleanedAnswers.filter(
      (answer) => answer.category === "Technical Skills",
    );

    const professionalAnswers = cleanedAnswers.filter(
      (answer) => answer.category === "Professional Skills",
    );

    const aptitudeAnswers = cleanedAnswers.filter(
      (answer) => answer.category === "Aptitude",
    );

    const calculateAverage = (items) => {
      if (items.length === 0) {
        return 0;
      }

      const total = items.reduce((sum, item) => sum + item.score, 0);

      return Math.round(total / items.length);
    };

    const technicalScore = calculateAverage(technicalAnswers);

    const professionalScore = calculateAverage(professionalAnswers);

    const aptitudeScore = calculateAverage(aptitudeAnswers);

    const overallScore = Math.round(
      (technicalScore + professionalScore + aptitudeScore) / 3,
    );

    const student = await User.findById(req.user._id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found.",
      });
    }

    const currentTechnicalSkills = Array.isArray(student.skills)
      ? [...student.skills]
      : [];

    const currentSoftSkills = Array.isArray(student.softSkills)
      ? [...student.softSkills]
      : [];

    const strengths = [];
    const gaps = [];

    technicalAnswers.forEach((answer) => {
      if (!answer.skill) {
        return;
      }

      const level = getLevelFromScore(answer.score);

      const existingIndex = currentTechnicalSkills.findIndex(
        (skill) => skill.name.toLowerCase() === answer.skill.toLowerCase(),
      );

      if (existingIndex >= 0) {
        currentTechnicalSkills[existingIndex].level = level;
      } else {
        currentTechnicalSkills.push({
          name: answer.skill,
          level,
        });
      }

      if (answer.score >= 75) {
        strengths.push(answer.skill);
      }

      if (answer.score < 75) {
        gaps.push(answer.skill);
      }
    });

    professionalAnswers.forEach((answer) => {
      if (!answer.skill) {
        return;
      }

      const level = getLevelFromScore(answer.score);

      const existingIndex = currentSoftSkills.findIndex(
        (skill) => skill.name.toLowerCase() === answer.skill.toLowerCase(),
      );

      if (existingIndex >= 0) {
        currentSoftSkills[existingIndex].level = level;
      } else {
        currentSoftSkills.push({
          name: answer.skill,
          level,
        });
      }

      if (answer.score >= 75) {
        strengths.push(answer.skill);
      }

      if (answer.score < 75) {
        gaps.push(answer.skill);
      }
    });

    student.skills = currentTechnicalSkills;

    student.softSkills = currentSoftSkills;

    student.skillGaps = [...new Set(gaps)];

    student.assessmentCompleted = true;

    student.assessmentScore = overallScore;

    await student.save();

    const assessment = await Assessment.create({
      student: student._id,
      answers: cleanedAnswers,
      overallScore,
      technicalScore,
      professionalScore,
      aptitudeScore,
      completedAt: new Date(),
    });

    const technicalSkills = technicalAnswers.map((answer) => ({
      name: answer.skill,
      score: answer.score,
      level: getLevelFromScore(answer.score),
    }));

    const professionalSkills = professionalAnswers.map((answer) => ({
      name: answer.skill,
      score: answer.score,
      level: getLevelFromScore(answer.score),
    }));

    return res.status(201).json({
      message: "Assessment submitted successfully.",

      assessmentId: assessment._id,

      result: {
        overallScore,
        technicalScore,
        professionalScore,
        aptitudeScore,
        technicalSkills,
        professionalSkills,
        strengths: [...new Set(strengths)],
        gaps: [...new Set(gaps)],
      },
    });
  } catch (error) {
    console.error("Assessment submission error:", error);

    return res.status(500).json({
      message: "Server error while submitting assessment.",
    });
  }
});

router.get("/latest", protect, authorize("Student"), async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      student: req.user._id,
    }).sort({
      completedAt: -1,
    });

    return res.status(200).json({
      assessment,
    });
  } catch (error) {
    console.error("Latest assessment error:", error);

    return res.status(500).json({
      message: "Failed to fetch latest assessment.",
    });
  }
});

router.get("/result", protect, authorize("Student"), async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      student: req.user._id,
    }).sort({
      completedAt: -1,
    });

    if (!assessment) {
      return res.status(404).json({
        message: "No completed assessment found.",
      });
    }

    const technicalSkills = assessment.answers
      .filter((answer) => answer.category === "Technical Skills")
      .map((answer) => ({
        name: answer.skill,
        score: answer.score,
        level: getLevelFromScore(answer.score),
      }));

    const professionalSkills = assessment.answers
      .filter((answer) => answer.category === "Professional Skills")
      .map((answer) => ({
        name: answer.skill,
        score: answer.score,
        level: getLevelFromScore(answer.score),
      }));

    const strengths = [
      ...new Set(
        assessment.answers
          .filter((answer) => answer.type === "skill" && answer.score >= 75)
          .map((answer) => answer.skill)
          .filter(Boolean),
      ),
    ];

    const gaps = [
      ...new Set(
        assessment.answers
          .filter((answer) => answer.type === "skill" && answer.score < 75)
          .map((answer) => answer.skill)
          .filter(Boolean),
      ),
    ];

    return res.status(200).json({
      result: {
        overallScore: assessment.overallScore,

        technicalScore: assessment.technicalScore,

        professionalScore: assessment.professionalScore,

        aptitudeScore: assessment.aptitudeScore,

        technicalSkills,

        professionalSkills,

        strengths,

        gaps,

        completedAt: assessment.completedAt,
      },
    });
  } catch (error) {
    console.error("Assessment result error:", error);

    return res.status(500).json({
      message: "Failed to fetch assessment result.",
    });
  }
});

module.exports = router;
