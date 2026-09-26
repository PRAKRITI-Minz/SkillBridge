const express = require("express");

const InternshipRecord = require("../models/InternshipRecord");
const Opportunity = require("../models/Opportunity");
const User = require("../models/User");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================================
// HELPER FUNCTIONS
// =====================================================

const populateInternship = (query) => {
  return query
    .populate("student", "name email institution department skills interests")
    .populate("mentor", "name email role institution department")
    .populate(
      "opportunity",
      "title organization description type skillsRequired duration mode location deadline stipend postedBy",
    )
    .populate("application", "status createdAt");
};

const isRecordOwner = (record, userId) => {
  return record.opportunity?.postedBy?.toString() === userId.toString();
};

const isStudent = (record, userId) => {
  return record.student?._id?.toString() === userId.toString();
};

const isMentor = (record, userId) => {
  return record.mentor?._id?.toString() === userId.toString();
};

// =====================================================
// STUDENT - MY INTERNSHIPS
// =====================================================

router.get("/my", protect, authorize("Student"), async (req, res) => {
  try {
    const records = await populateInternship(
      InternshipRecord.find({
        student: req.user._id,
      }).sort({
        createdAt: -1,
      }),
    );

    res.status(200).json({
      count: records.length,
      internships: records,
    });
  } catch (error) {
    console.error("Get student internships error:", error);

    res.status(500).json({
      message: "Server error while fetching internships.",
    });
  }
});

// =====================================================
// INDUSTRY / ACADEMIA - MANAGE INTERNSHIPS
// =====================================================

router.get(
  "/manage",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const opportunities = await Opportunity.find({
        postedBy: req.user._id,
      }).select("_id");

      const opportunityIds = opportunities.map((item) => item._id);

      const records = await populateInternship(
        InternshipRecord.find({
          opportunity: {
            $in: opportunityIds,
          },
        }).sort({
          createdAt: -1,
        }),
      );

      res.status(200).json({
        count: records.length,
        internships: records,
      });
    } catch (error) {
      console.error("Get managed internships error:", error);

      res.status(500).json({
        message: "Server error while fetching internship records.",
      });
    }
  },
);

// =====================================================
// GET ONE INTERNSHIP
// =====================================================

router.get(
  "/:id",
  protect,
  authorize("Student", "Industry", "Academia"),
  async (req, res) => {
    try {
      const record = await populateInternship(
        InternshipRecord.findById(req.params.id),
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      const userId = req.user._id.toString();

      const allowed =
        isStudent(record, userId) ||
        isRecordOwner(record, userId) ||
        isMentor(record, userId);

      if (!allowed) {
        return res.status(403).json({
          message: "You are not authorized to view this internship.",
        });
      }

      res.status(200).json({
        internship: record,
      });
    } catch (error) {
      console.error("Get internship error:", error);

      res.status(500).json({
        message: "Server error while fetching internship.",
      });
    }
  },
);

// =====================================================
// INDUSTRY / ACADEMIA - START INTERNSHIP
// =====================================================

router.patch(
  "/:id/start",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      if (record.opportunity.postedBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You are not authorized to start this internship.",
        });
      }

      if (record.status === "Completed") {
        return res.status(400).json({
          message: "This internship has already been completed.",
        });
      }

      const { startDate, expectedEndDate } = req.body;

      record.status = "In Progress";

      record.startDate = startDate
        ? new Date(startDate)
        : record.startDate || new Date();

      if (expectedEndDate) {
        record.expectedEndDate = new Date(expectedEndDate);
      }

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Internship started successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Start internship error:", error);

      res.status(500).json({
        message: "Server error while starting internship.",
      });
    }
  },
);

// =====================================================
// STUDENT - UPDATE PROGRESS
// =====================================================

router.patch(
  "/:id/progress",
  protect,
  authorize("Student"),
  async (req, res) => {
    try {
      const { progress, studentNotes } = req.body;

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      if (record.student.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You are not authorized to update this internship.",
        });
      }

      const numericProgress = Number(progress);

      if (
        !Number.isInteger(numericProgress) ||
        numericProgress < 0 ||
        numericProgress > 100
      ) {
        return res.status(400).json({
          message: "Progress must be an integer between 0 and 100.",
        });
      }

      if (record.status === "Completed") {
        return res.status(400).json({
          message: "This internship is already completed.",
        });
      }

      record.progress = numericProgress;

      if (studentNotes !== undefined) {
        record.studentNotes = String(studentNotes).trim();
      }

      if (record.status === "Not Started") {
        record.status = "In Progress";

        if (!record.startDate) {
          record.startDate = new Date();
        }
      }

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Internship progress updated successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Update internship progress error:", error);

      res.status(500).json({
        message: "Server error while updating internship progress.",
      });
    }
  },
);

// =====================================================
// STUDENT / INDUSTRY / ACADEMIA - ADD MILESTONE
// =====================================================

router.post(
  "/:id/milestones",
  protect,
  authorize("Student", "Industry", "Academia"),
  async (req, res) => {
    try {
      const { title, description, dueDate } = req.body;

      if (!title || !String(title).trim()) {
        return res.status(400).json({
          message: "Milestone title is required.",
        });
      }

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      const userId = req.user._id.toString();

      const allowed =
        record.student.toString() === userId ||
        record.opportunity.postedBy.toString() === userId;

      if (!allowed) {
        return res.status(403).json({
          message: "You are not authorized to add milestones.",
        });
      }

      record.milestones.push({
        title: String(title).trim(),

        description: description ? String(description).trim() : "",

        dueDate: dueDate ? new Date(dueDate) : null,
      });

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(201).json({
        message: "Milestone added successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Add milestone error:", error);

      res.status(500).json({
        message: "Server error while adding milestone.",
      });
    }
  },
);

// =====================================================
// STUDENT / INDUSTRY / ACADEMIA - UPDATE MILESTONE
// =====================================================

router.patch(
  "/:id/milestones/:milestoneId",
  protect,
  authorize("Student", "Industry", "Academia"),
  async (req, res) => {
    try {
      const { status, title, description, dueDate } = req.body;

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      const userId = req.user._id.toString();

      const allowed =
        record.student.toString() === userId ||
        record.opportunity.postedBy.toString() === userId;

      if (!allowed) {
        return res.status(403).json({
          message: "You are not authorized to update milestones.",
        });
      }

      const milestone = record.milestones.id(req.params.milestoneId);

      if (!milestone) {
        return res.status(404).json({
          message: "Milestone not found.",
        });
      }

      if (title !== undefined) {
        milestone.title = String(title).trim();
      }

      if (description !== undefined) {
        milestone.description = String(description).trim();
      }

      if (dueDate !== undefined) {
        milestone.dueDate = dueDate ? new Date(dueDate) : null;
      }

      if (status !== undefined) {
        const allowedStatuses = ["Pending", "In Progress", "Completed"];

        if (!allowedStatuses.includes(status)) {
          return res.status(400).json({
            message: "Invalid milestone status.",
          });
        }

        milestone.status = status;

        if (status === "Completed") {
          milestone.completedAt = new Date();
        } else {
          milestone.completedAt = null;
        }
      }

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Milestone updated successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Update milestone error:", error);

      res.status(500).json({
        message: "Server error while updating milestone.",
      });
    }
  },
);

// =====================================================
// INDUSTRY / ACADEMIA - ASSIGN MENTOR
// =====================================================

router.patch(
  "/:id/mentor",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const { mentorId } = req.body;

      if (!mentorId) {
        return res.status(400).json({
          message: "Mentor ID is required.",
        });
      }

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      if (record.opportunity.postedBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You are not authorized to assign a mentor.",
        });
      }

      const mentor = await User.findById(mentorId).select(
        "name email role institution department",
      );

      if (!mentor) {
        return res.status(404).json({
          message: "Mentor not found.",
        });
      }

      if (!["Industry", "Academia"].includes(mentor.role)) {
        return res.status(400).json({
          message:
            "Only industry or academia users can be assigned as mentors.",
        });
      }

      record.mentor = mentor._id;

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Mentor assigned successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Assign mentor error:", error);

      res.status(500).json({
        message: "Server error while assigning mentor.",
      });
    }
  },
);

// =====================================================
// MENTOR / INDUSTRY / ACADEMIA - FEEDBACK
// =====================================================

router.patch(
  "/:id/feedback",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const { rating, comments, strengths, improvementAreas } = req.body;

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      const userId = req.user._id.toString();

      const owner = record.opportunity.postedBy.toString() === userId;

      const assignedMentor =
        record.mentor && record.mentor.toString() === userId;

      if (!owner && !assignedMentor) {
        return res.status(403).json({
          message: "You are not authorized to provide feedback.",
        });
      }

      if (rating !== undefined) {
        const numericRating = Number(rating);

        if (numericRating < 1 || numericRating > 5) {
          return res.status(400).json({
            message: "Rating must be between 1 and 5.",
          });
        }

        record.mentorFeedback.rating = numericRating;
      }

      if (comments !== undefined) {
        record.mentorFeedback.comments = String(comments).trim();
      }

      if (strengths !== undefined) {
        record.mentorFeedback.strengths = String(strengths).trim();
      }

      if (improvementAreas !== undefined) {
        record.mentorFeedback.improvementAreas =
          String(improvementAreas).trim();
      }

      record.mentorFeedback.mentor = req.user._id;

      record.mentorFeedback.submittedAt = new Date();

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Mentor feedback saved successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Mentor feedback error:", error);

      res.status(500).json({
        message: "Server error while saving mentor feedback.",
      });
    }
  },
);

// =====================================================
// MENTOR / INDUSTRY / ACADEMIA - COMPLETE INTERNSHIP
// =====================================================

router.patch(
  "/:id/complete",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const { completionNotes } = req.body;

      const record = await InternshipRecord.findById(req.params.id).populate(
        "opportunity",
      );

      if (!record) {
        return res.status(404).json({
          message: "Internship record not found.",
        });
      }

      const userId = req.user._id.toString();

      const owner = record.opportunity.postedBy.toString() === userId;

      const assignedMentor =
        record.mentor && record.mentor.toString() === userId;

      if (!owner && !assignedMentor) {
        return res.status(403).json({
          message: "You are not authorized to complete this internship.",
        });
      }

      if (record.status === "Completed") {
        return res.status(400).json({
          message: "Internship is already completed.",
        });
      }

      record.status = "Completed";

      record.progress = 100;

      record.completedAt = new Date();

      if (completionNotes !== undefined) {
        record.completionNotes = String(completionNotes).trim();
      }

      const updatedRecord = await record.save();

      const populatedRecord = await populateInternship(
        InternshipRecord.findById(updatedRecord._id),
      );

      res.status(200).json({
        message: "Internship completed successfully.",
        internship: populatedRecord,
      });
    } catch (error) {
      console.error("Complete internship error:", error);

      res.status(500).json({
        message: "Server error while completing internship.",
      });
    }
  },
);

module.exports = router;
