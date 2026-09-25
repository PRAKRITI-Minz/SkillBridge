const express = require("express");

const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

/* =========================================
   STUDENT - APPLY FOR OPPORTUNITY
========================================= */

router.post(
  "/:opportunityId",
  protect,
  authorize("Student"),
  async (req, res) => {
    try {
      const { coverLetter, resumeUrl } = req.body;

      const opportunity = await Opportunity.findById(req.params.opportunityId);

      if (!opportunity) {
        return res.status(404).json({
          message: "Opportunity not found.",
        });
      }

      if (opportunity.status !== "Open") {
        return res.status(400).json({
          message: "This opportunity is no longer open.",
        });
      }

      /* Check duplicate application */
      const existingApplication = await Application.findOne({
        student: req.user._id,
        opportunity: opportunity._id,
      });

      if (existingApplication) {
        return res.status(400).json({
          message: "You have already applied for this opportunity.",
        });
      }

      const application = await Application.create({
        student: req.user._id,
        opportunity: opportunity._id,
        coverLetter: coverLetter || "",
        resumeUrl: resumeUrl || "",
      });

      const populatedApplication = await application.populate([
        {
          path: "student",
          select: "name email role",
        },
        {
          path: "opportunity",
          select: "title organization type",
        },
      ]);

      res.status(201).json({
        message: "Application submitted successfully.",
        application: populatedApplication,
      });
    } catch (error) {
      console.error("Apply error:", error);

      res.status(500).json({
        message: "Server error while applying.",
      });
    }
  },
);

/* =========================================
   STUDENT - VIEW MY APPLICATIONS
========================================= */

router.get("/my", protect, authorize("Student"), async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.user._id,
    })
      .populate(
        "opportunity",
        "title organization type duration mode location deadline stipend status",
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get my applications error:", error);

    res.status(500).json({
      message: "Server error while fetching applications.",
    });
  }
});

/* =========================================
   INDUSTRY / ACADEMIA - VIEW RECEIVED APPLICATIONS
========================================= */

router.get(
  "/received",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const opportunities = await Opportunity.find({
        postedBy: req.user._id,
      }).select("_id");

      const opportunityIds = opportunities.map(
        (opportunity) => opportunity._id,
      );

      const applications = await Application.find({
        opportunity: { $in: opportunityIds },
      })
        .populate(
          "student",
          "name email institution department skills interests projects",
        )
        .populate(
          "opportunity",
          "title organization description type skillsRequired duration mode location deadline stipend",
        )
        .sort({ createdAt: -1 });

      res.status(200).json({
        count: applications.length,
        applications,
      });
    } catch (error) {
      console.error("Get received applications error:", error);

      res.status(500).json({
        message: "Server error while fetching received applications.",
      });
    }
  },
);

/* =========================================
   INDUSTRY / ACADEMIA - UPDATE APPLICATION STATUS
========================================= */

router.patch(
  "/:id/status",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "Applied",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected",
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid application status.",
        });
      }

      const application = await Application.findById(req.params.id).populate(
        "opportunity",
      );

      if (!application) {
        return res.status(404).json({
          message: "Application not found.",
        });
      }

      /* Only the person who posted the opportunity
         can update its applications */
      if (
        application.opportunity.postedBy.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          message: "You are not authorized to update this application.",
        });
      }

      application.status = status;

      const updatedApplication = await application.save();

      const populatedApplication = await updatedApplication.populate([
        {
          path: "student",
          select: "name email role",
        },
        {
          path: "opportunity",
          select: "title organization type",
        },
      ]);

      res.status(200).json({
        message: "Application status updated successfully.",
        application: populatedApplication,
      });
    } catch (error) {
      console.error("Update application status error:", error);

      res.status(500).json({
        message: "Server error while updating application status.",
      });
    }
  },
);

module.exports = router;
