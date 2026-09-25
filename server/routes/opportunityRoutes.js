const express = require("express");

const Opportunity = require("../models/Opportunity");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// =========================
// GET ALL OPPORTUNITIES
// =========================

router.get("/", protect, async (req, res) => {
  try {
    const { type, mode, search } = req.query;

    const filter = {};

    // Filter by type
    if (type) {
      filter.type = type;
    }

    // Filter by mode
    if (mode) {
      filter.mode = mode;
    }

    // Search title, organization or description
    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          organization: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const opportunities = await Opportunity.find(filter)
      .populate("postedBy", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: opportunities.length,
      opportunities,
    });
  } catch (error) {
    console.error("Get opportunities error:", error);

    res.status(500).json({
      message: "Server error while fetching opportunities.",
    });
  }
});

// =========================
// GET SINGLE OPPORTUNITY
// =========================

router.get("/:id", protect, async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).populate(
      "postedBy",
      "name email role",
    );

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found.",
      });
    }

    res.status(200).json({
      opportunity,
    });
  } catch (error) {
    console.error("Get opportunity error:", error);

    res.status(500).json({
      message: "Server error while fetching opportunity.",
    });
  }
});

// =========================
// CREATE OPPORTUNITY
// INDUSTRY / ACADEMIA ONLY
// =========================

router.post(
  "/",
  protect,
  authorize("Industry", "Academia"),
  async (req, res) => {
    try {
      const {
        title,
        organization,
        description,
        type,
        skillsRequired,
        duration,
        mode,
        location,
        deadline,
        stipend,
      } = req.body;

      if (!title || !organization || !description || !type) {
        return res.status(400).json({
          message: "Title, organization, description and type are required.",
        });
      }

      const opportunity = await Opportunity.create({
        title,
        organization,
        description,
        type,
        skillsRequired: skillsRequired || [],
        duration: duration || "",
        mode: mode || "Online",
        location: location || "",
        deadline,
        stipend: stipend || 0,
        postedBy: req.user._id,
      });

      const populatedOpportunity = await opportunity.populate(
        "postedBy",
        "name email role",
      );

      res.status(201).json({
        message: "Opportunity created successfully.",
        opportunity: populatedOpportunity,
      });
    } catch (error) {
      console.error("Create opportunity error:", error);

      res.status(500).json({
        message: "Server error while creating opportunity.",
      });
    }
  },
);

// =========================
// UPDATE OPPORTUNITY
// OWNER ONLY
// =========================

router.put("/:id", protect, async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found.",
      });
    }

    // Only the person who posted it can update it
    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to update this opportunity.",
      });
    }

    const {
      title,
      organization,
      description,
      type,
      skillsRequired,
      duration,
      mode,
      location,
      deadline,
      stipend,
      status,
    } = req.body;

    if (title !== undefined) {
      opportunity.title = title;
    }

    if (organization !== undefined) {
      opportunity.organization = organization;
    }

    if (description !== undefined) {
      opportunity.description = description;
    }

    if (type !== undefined) {
      opportunity.type = type;
    }

    if (skillsRequired !== undefined) {
      opportunity.skillsRequired = skillsRequired;
    }

    if (duration !== undefined) {
      opportunity.duration = duration;
    }

    if (mode !== undefined) {
      opportunity.mode = mode;
    }

    if (location !== undefined) {
      opportunity.location = location;
    }

    if (deadline !== undefined) {
      opportunity.deadline = deadline;
    }

    if (stipend !== undefined) {
      opportunity.stipend = stipend;
    }

    if (status !== undefined) {
      opportunity.status = status;
    }

    const updatedOpportunity = await opportunity.save();

    res.status(200).json({
      message: "Opportunity updated successfully.",
      opportunity: updatedOpportunity,
    });
  } catch (error) {
    console.error("Update opportunity error:", error);

    res.status(500).json({
      message: "Server error while updating opportunity.",
    });
  }
});

module.exports = router;
