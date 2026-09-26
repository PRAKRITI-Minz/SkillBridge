const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ==========================================
    // BASIC USER INFORMATION
    // ==========================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      required: true,
      enum: ["Student", "Industry", "Academia", "Institution"],
    },

    // ==========================================
    // PROFILE INFORMATION
    // ==========================================

    institution: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    // ==========================================
    // TECHNICAL SKILLS
    // ==========================================

    skills: [
      {
        name: {
          type: String,
          trim: true,
        },

        level: {
          type: String,
          enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
        },
      },
    ],

    // ==========================================
    // SOFT / PROFESSIONAL SKILLS
    // ==========================================

    softSkills: [
      {
        name: {
          type: String,
          trim: true,
        },

        level: {
          type: String,
          enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
        },
      },
    ],

    // ==========================================
    // SKILL GAPS
    // ==========================================

    skillGaps: [
      {
        type: String,
        trim: true,
      },
    ],

    // ==========================================
    // INTERESTS
    // ==========================================

    interests: [
      {
        type: String,
        trim: true,
      },
    ],

    // ==========================================
    // CERTIFICATIONS
    // ==========================================

    certifications: [
      {
        name: {
          type: String,
          trim: true,
        },

        issuer: {
          type: String,
          trim: true,
        },

        year: {
          type: Number,
        },
      },
    ],

    // ==========================================
    // PROJECTS
    // ==========================================

    projects: [
      {
        title: {
          type: String,
          trim: true,
        },

        description: {
          type: String,
          trim: true,
        },

        technologies: [
          {
            type: String,
            trim: true,
          },
        ],

        link: {
          type: String,
          default: "",
        },
      },
    ],

    // ==========================================
    // ACHIEVEMENTS
    // ==========================================

    achievements: [
      {
        title: {
          type: String,
          trim: true,
        },

        description: {
          type: String,
          trim: true,
        },

        date: {
          type: String,
          default: "",
          trim: true,
        },
      },
    ],

    // ==========================================
    // PROFESSIONAL LINKS
    // ==========================================

    professionalLinks: {
      github: {
        type: String,
        default: "",
        trim: true,
      },

      linkedin: {
        type: String,
        default: "",
        trim: true,
      },

      portfolio: {
        type: String,
        default: "",
        trim: true,
      },
    },

    // ==========================================
    // PORTFOLIO VISIBILITY
    // ==========================================

    portfolioVisibility: {
      type: String,
      enum: ["Private", "Public"],
      default: "Private",
    },

    // ==========================================
    // ASSESSMENT
    // ==========================================

    assessmentCompleted: {
      type: Boolean,
      default: false,
    },

    assessmentScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // ==========================================
    // PROFILE COMPLETION
    // ==========================================

    profileCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
