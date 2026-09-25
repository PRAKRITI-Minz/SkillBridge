const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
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
    },

    type: {
      type: String,
      required: true,
      enum: [
        "Internship",
        "Job",
        "Faculty Internship",
        "Industrial Training",
        "FDP",
        "Research",
        "Consultancy",
        "Live Project",
      ],
    },

    skillsRequired: [
      {
        type: String,
        trim: true,
      },
    ],

    duration: {
      type: String,
      default: "",
    },

    mode: {
      type: String,
      enum: ["Online", "Hybrid", "On-site"],
      default: "Online",
    },

    location: {
      type: String,
      default: "",
    },

    deadline: {
      type: Date,
    },

    stipend: {
      type: Number,
      default: 0,
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Open", "Closed"],
      default: "Open",
    },
  },
  {
    timestamps: true,
  },
);

const Opportunity = mongoose.model("Opportunity", opportunitySchema);

module.exports = Opportunity;
