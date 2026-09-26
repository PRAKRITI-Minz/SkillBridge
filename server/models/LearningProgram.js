const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    enrolledAt: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["Enrolled", "Completed", "Dropped"],
      default: "Enrolled",
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    _id: false,
  },
);

const learningProgramSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    organization: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Training", "Certification", "Workshop", "Mentorship"],
    },

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },

    duration: {
      type: String,
      default: "",
      trim: true,
    },

    mode: {
      type: String,
      enum: ["Online", "Hybrid", "On-site"],
      default: "Online",
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    registrationDeadline: {
      type: Date,
    },

    programUrl: {
      type: String,
      default: "",
      trim: true,
    },

    certificateProvided: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["Open", "Closed"],
      default: "Open",
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    enrollments: {
      type: [enrollmentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const LearningProgram = mongoose.model(
  "LearningProgram",
  learningProgramSchema,
);

module.exports = LearningProgram;
