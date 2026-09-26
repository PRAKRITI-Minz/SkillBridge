const mongoose = require("mongoose");

const assessmentAnswerSchema = new mongoose.Schema(
  {
    questionId: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Technical Skills", "Professional Skills", "Aptitude"],
    },

    type: {
      type: String,
      required: true,
      enum: ["skill", "aptitude"],
    },

    skill: {
      type: String,
      default: "",
      trim: true,
    },

    answer: {
      type: String,
      required: true,
    },

    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
  },
  { _id: false },
);

const assessmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    answers: {
      type: [assessmentAnswerSchema],
      required: true,
    },

    overallScore: {
      type: Number,
      default: 0,
    },

    technicalScore: {
      type: Number,
      default: 0,
    },

    professionalScore: {
      type: Number,
      default: 0,
    },

    aptitudeScore: {
      type: Number,
      default: 0,
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

assessmentSchema.index({
  student: 1,
  completedAt: -1,
});

const Assessment = mongoose.model("Assessment", assessmentSchema);

module.exports = Assessment;
