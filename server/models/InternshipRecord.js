const mongoose = require("mongoose");

const milestoneSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    dueDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    _id: true,
  },
);

const internshipRecordSchema = new mongoose.Schema(
  {
    // ==========================================
    // REFERENCES
    // ==========================================

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    opportunity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
    },

    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      unique: true,
    },

    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // ==========================================
    // INTERNSHIP STATUS
    // ==========================================

    status: {
      type: String,
      enum: ["Not Started", "In Progress", "Completed"],
      default: "Not Started",
    },

    // ==========================================
    // DATES
    // ==========================================

    startDate: {
      type: Date,
      default: null,
    },

    expectedEndDate: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    // ==========================================
    // PROGRESS
    // ==========================================

    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    // ==========================================
    // MILESTONES
    // ==========================================

    milestones: {
      type: [milestoneSchema],
      default: [],
    },

    // ==========================================
    // STUDENT NOTES
    // ==========================================

    studentNotes: {
      type: String,
      default: "",
      trim: true,
    },

    // ==========================================
    // MENTOR FEEDBACK
    // ==========================================

    mentorFeedback: {
      mentor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      rating: {
        type: Number,
        min: 1,
        max: 5,
        default: null,
      },

      comments: {
        type: String,
        default: "",
        trim: true,
      },

      strengths: {
        type: String,
        default: "",
        trim: true,
      },

      improvementAreas: {
        type: String,
        default: "",
        trim: true,
      },

      submittedAt: {
        type: Date,
        default: null,
      },
    },

    // ==========================================
    // COMPLETION
    // ==========================================

    completionNotes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

internshipRecordSchema.index({
  student: 1,
  status: 1,
});

internshipRecordSchema.index({
  mentor: 1,
});

const InternshipRecord = mongoose.model(
  "InternshipRecord",
  internshipRecordSchema,
);

module.exports = InternshipRecord;
