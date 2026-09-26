const express = require("express");

const router = express.Router();

const LearningProgram = require("../models/LearningProgram");

const { protect, authorize } = require("../middleware/authMiddleware");

// =====================================================
// GET ALL LEARNING PROGRAMS
// =====================================================

router.get("/", protect, async (req, res) => {
  try {
    const { category, level, mode, search, skill } = req.query;

    const filter = {
      status: "Open",
    };

    if (category) {
      filter.category = category;
    }

    if (level) {
      filter.level = level;
    }

    if (mode) {
      filter.mode = mode;
    }

    if (skill) {
      filter.skills = {
        $regex: skill,
        $options: "i",
      };
    }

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
        {
          skills: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const programs = await LearningProgram.find(filter)
      .populate("postedBy", "name email role")
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      programs,
    });
  } catch (error) {
    console.error("Fetch learning programs error:", error);

    return res.status(500).json({
      message: "Failed to fetch learning programs.",
    });
  }
});

// =====================================================
// MY ENROLLED PROGRAMS
// IMPORTANT: KEEP THIS BEFORE /:id
// =====================================================

router.get("/student/my", protect, authorize("Student"), async (req, res) => {
  try {
    const programs = await LearningProgram.find({
      "enrollments.student": req.user._id,
    }).sort({
      createdAt: -1,
    });

    const enrolledPrograms = programs.map((program) => {
      const enrollment = program.enrollments.find(
        (item) => item.student.toString() === req.user._id.toString(),
      );

      return {
        _id: program._id,
        title: program.title,
        organization: program.organization,
        description: program.description,
        category: program.category,
        skills: program.skills,
        level: program.level,
        duration: program.duration,
        mode: program.mode,
        location: program.location,
        programUrl: program.programUrl,
        certificateProvided: program.certificateProvided,
        status: program.status,
        enrollmentStatus: enrollment?.status || "Enrolled",
        progress: enrollment?.progress || 0,
        enrolledAt: enrollment?.enrolledAt,
      };
    });

    return res.status(200).json({
      programs: enrolledPrograms,
    });
  } catch (error) {
    console.error("My learning programs error:", error);

    return res.status(500).json({
      message: "Failed to fetch enrolled programs.",
    });
  }
});

// =====================================================
// MY POSTED PROGRAMS
// IMPORTANT: KEEP THIS BEFORE /:id
// =====================================================

router.get("/industry/my", protect, authorize("Industry"), async (req, res) => {
  try {
    const programs = await LearningProgram.find({
      postedBy: req.user._id,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      programs,
    });
  } catch (error) {
    console.error("Industry learning programs error:", error);

    return res.status(500).json({
      message: "Failed to fetch your learning programs.",
    });
  }
});

// =====================================================
// GET SINGLE PROGRAM
// =====================================================

router.get("/:id", protect, async (req, res) => {
  try {
    const program = await LearningProgram.findById(req.params.id).populate(
      "postedBy",
      "name email role",
    );

    if (!program) {
      return res.status(404).json({
        message: "Learning program not found.",
      });
    }

    return res.status(200).json({
      program,
    });
  } catch (error) {
    console.error("Fetch learning program error:", error);

    return res.status(500).json({
      message: "Failed to fetch learning program.",
    });
  }
});

// =====================================================
// CREATE LEARNING PROGRAM
// INDUSTRY ONLY
// =====================================================

router.post("/", protect, authorize("Industry"), async (req, res) => {
  try {
    const {
      title,
      organization,
      description,
      category,
      skills,
      level,
      duration,
      mode,
      location,
      startDate,
      endDate,
      registrationDeadline,
      programUrl,
      certificateProvided,
    } = req.body;

    if (!title || !organization || !description || !category) {
      return res.status(400).json({
        message: "Title, organization, description and category are required.",
      });
    }

    const program = await LearningProgram.create({
      title,
      organization,
      description,
      category,
      skills: Array.isArray(skills)
        ? skills.map((skill) => String(skill).trim()).filter(Boolean)
        : [],
      level: level || "Beginner",
      duration: duration || "",
      mode: mode || "Online",
      location: location || "",
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      registrationDeadline: registrationDeadline || undefined,
      programUrl: programUrl || "",
      certificateProvided: Boolean(certificateProvided),
      postedBy: req.user._id,
    });

    return res.status(201).json({
      message: "Learning program created successfully.",
      program,
    });
  } catch (error) {
    console.error("Create learning program error:", error);

    return res.status(500).json({
      message: "Failed to create learning program.",
    });
  }
});

// =====================================================
// UPDATE OWN LEARNING PROGRAM
// INDUSTRY ONLY
// =====================================================

router.put("/:id", protect, authorize("Industry"), async (req, res) => {
  try {
    const program = await LearningProgram.findById(req.params.id);

    if (!program) {
      return res.status(404).json({
        message: "Learning program not found.",
      });
    }

    if (program.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can only update your own learning programs.",
      });
    }

    const allowedFields = [
      "title",
      "organization",
      "description",
      "category",
      "skills",
      "level",
      "duration",
      "mode",
      "location",
      "startDate",
      "endDate",
      "registrationDeadline",
      "programUrl",
      "certificateProvided",
      "status",
    ];

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        program[field] = req.body[field];
      }
    });

    await program.save();

    return res.status(200).json({
      message: "Learning program updated successfully.",
      program,
    });
  } catch (error) {
    console.error("Update learning program error:", error);

    return res.status(500).json({
      message: "Failed to update learning program.",
    });
  }
});

// =====================================================
// ENROLL STUDENT
// =====================================================

router.post("/:id/enroll", protect, authorize("Student"), async (req, res) => {
  try {
    const program = await LearningProgram.findById(req.params.id);

    if (!program) {
      return res.status(404).json({
        message: "Learning program not found.",
      });
    }

    if (program.status !== "Open") {
      return res.status(400).json({
        message: "This learning program is closed.",
      });
    }

    if (
      program.registrationDeadline &&
      new Date(program.registrationDeadline) < new Date()
    ) {
      return res.status(400).json({
        message: "The registration deadline has passed.",
      });
    }

    const existingEnrollment = program.enrollments.find(
      (enrollment) => enrollment.student.toString() === req.user._id.toString(),
    );

    if (existingEnrollment) {
      return res.status(400).json({
        message: "You are already enrolled in this program.",
      });
    }

    program.enrollments.push({
      student: req.user._id,
    });

    await program.save();

    return res.status(201).json({
      message: "Successfully enrolled in learning program.",
    });
  } catch (error) {
    console.error("Learning program enrollment error:", error);

    return res.status(500).json({
      message: "Failed to enroll in learning program.",
    });
  }
});

module.exports = router;
