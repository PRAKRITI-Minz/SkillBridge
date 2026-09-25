const express = require("express");
const User = require("../models/User");
const Opportunity = require("../models/Opportunity");
const Application = require("../models/Application");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

/* =========================================
   INSTITUTION DASHBOARD
========================================= */

router.get(
  "/institution",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const totalStudents = await User.countDocuments({
        role: "Student",
      });

      const totalIndustryPartners = await User.countDocuments({
        role: "Industry",
      });

      const activeInternships = await Opportunity.countDocuments({
        type: "Internship",
        status: "Open",
      });

      const totalApplications = await Application.countDocuments();

      const selectedApplications = await Application.countDocuments({
        status: "Selected",
      });

      const placementReadiness =
        totalApplications > 0
          ? Math.round((selectedApplications / totalApplications) * 100)
          : 0;

      res.status(200).json({
        totalStudents,
        totalIndustryPartners,
        activeInternships,
        totalApplications,
        selectedApplications,
        placementReadiness,
      });
    } catch (error) {
      console.error("Institution dashboard error:", error);

      res.status(500).json({
        message: "Server error while fetching institution dashboard.",
      });
    }
  },
);

router.get(
  "/institution/partners",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const partners = await User.find({
        role: "Industry",
      })
        .select("name email institution bio")
        .sort({ createdAt: -1 });

      res.status(200).json({
        count: partners.length,
        partners,
      });
    } catch (error) {
      console.error("Institution partners error:", error);

      res.status(500).json({
        message: "Server error while fetching industry partners.",
      });
    }
  },
);

router.get(
  "/institution/skill-gaps",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const students = await User.find({
        role: "Student",
      }).select("skillGaps");

      const gapCounts = {};

      students.forEach((student) => {
        if (!student.skillGaps) return;

        student.skillGaps.forEach((gap) => {
          if (!gap) return;

          const skill = gap.trim();

          if (!skill) return;

          gapCounts[skill] = (gapCounts[skill] || 0) + 1;
        });
      });

      const skillGaps = Object.entries(gapCounts)
        .map(([skill, count]) => ({
          skill,
          count,
        }))
        .sort((a, b) => b.count - a.count);

      res.status(200).json({
        totalStudents: students.length,
        skillGaps,
      });
    } catch (error) {
      console.error("Skill gaps error:", error);

      res.status(500).json({
        message: "Server error while fetching skill gaps.",
      });
    }
  },
);

router.get(
  "/institution/activity",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const recentApplications = await Application.find()
        .populate("student", "name")
        .populate("opportunity", "title organization")
        .sort({ createdAt: -1 })
        .limit(5);

      const activities = recentApplications.map((application) => ({
        type: "Application",
        title: `${application.student?.name || "A student"} applied for ${
          application.opportunity?.title || "an opportunity"
        }`,
        description:
          application.opportunity?.organization || "Industry opportunity",
        status: application.status,
        createdAt: application.createdAt,
      }));

      res.status(200).json({
        activities,
      });
    } catch (error) {
      console.error("Institution activity error:", error);

      res.status(500).json({
        message: "Server error while fetching institution activity.",
      });
    }
  },
);
router.get(
  "/institution/students",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const students = await User.find({
        role: "Student",
      }).select(
        "name email institution department skills skillGaps profileCompleted createdAt",
      );

      const totalStudents = students.length;

      const completedProfiles = students.filter(
        (student) => student.profileCompleted,
      ).length;

      const studentsWithSkills = students.filter(
        (student) => student.skills && student.skills.length > 0,
      ).length;

      const studentsWithSkillGaps = students.filter(
        (student) => student.skillGaps && student.skillGaps.length > 0,
      ).length;

      const profileCompletion =
        totalStudents > 0
          ? Math.round((completedProfiles / totalStudents) * 100)
          : 0;

      const skillProfileCompletion =
        totalStudents > 0
          ? Math.round((studentsWithSkills / totalStudents) * 100)
          : 0;

      res.status(200).json({
        totalStudents,
        completedProfiles,
        studentsWithSkills,
        studentsWithSkillGaps,
        profileCompletion,
        skillProfileCompletion,
        students,
      });
    } catch (error) {
      console.error("Student analytics error:", error);

      res.status(500).json({
        message: "Server error while fetching student analytics.",
      });
    }
  },
);
router.get(
  "/institution/skills",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const students = await User.find({
        role: "Student",
      }).select("skills");

      const skillCounts = {};

      students.forEach((student) => {
        if (!student.skills) return;

        student.skills.forEach((skill) => {
          if (!skill.name) return;

          const skillName = skill.name.trim();

          if (!skillName) return;

          skillCounts[skillName] = (skillCounts[skillName] || 0) + 1;
        });
      });

      const skills = Object.entries(skillCounts)
        .map(([name, count]) => ({
          name,
          count,
        }))
        .sort((a, b) => b.count - a.count);

      res.status(200).json({
        totalStudents: students.length,
        skills,
      });
    } catch (error) {
      console.error("Skill analytics error:", error);

      res.status(500).json({
        message: "Server error while fetching skill analytics.",
      });
    }
  },
);
router.get(
  "/institution/placement",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const totalApplications = await Application.countDocuments();

      const shortlisted = await Application.countDocuments({
        status: "Shortlisted",
      });

      const interviews = await Application.countDocuments({
        status: "Interview",
      });

      const selected = await Application.countDocuments({
        status: "Selected",
      });

      const rejected = await Application.countDocuments({
        status: "Rejected",
      });

      const applied = await Application.countDocuments({
        status: "Applied",
      });

      const totalStudents = await User.countDocuments({
        role: "Student",
      });

      const placementRate =
        totalApplications > 0
          ? Math.round((selected / totalApplications) * 100)
          : 0;

      res.status(200).json({
        totalStudents,
        totalApplications,
        applied,
        shortlisted,
        interviews,
        selected,
        rejected,
        placementRate,
      });
    } catch (error) {
      console.error("Placement analytics error:", error);

      res.status(500).json({
        message: "Server error while fetching placement analytics.",
      });
    }
  },
);
router.get(
  "/institution/internships",
  protect,
  authorize("Institution"),
  async (req, res) => {
    try {
      const totalInternships = await Opportunity.countDocuments({
        type: "Internship",
      });

      const activeInternships = await Opportunity.countDocuments({
        type: "Internship",
        status: "Open",
      });

      const closedInternships = await Opportunity.countDocuments({
        type: "Internship",
        status: "Closed",
      });

      const internshipApplications = await Application.countDocuments({
        opportunity: {
          $in: await Opportunity.find({
            type: "Internship",
          }).distinct("_id"),
        },
      });

      const selectedInterns = await Application.countDocuments({
        opportunity: {
          $in: await Opportunity.find({
            type: "Internship",
          }).distinct("_id"),
        },
        status: "Selected",
      });

      const companiesOfferingInternships = await Opportunity.distinct(
        "postedBy",
        {
          type: "Internship",
        },
      );

      res.status(200).json({
        totalInternships,
        activeInternships,
        closedInternships,
        internshipApplications,
        selectedInterns,
        companiesOfferingInternships: companiesOfferingInternships.length,
      });
    } catch (error) {
      console.error("Internship analytics error:", error);

      res.status(500).json({
        message: "Server error while fetching internship analytics.",
      });
    }
  },
);
router.get(
  "/institution/open-opportunities",
  protect,
  authorize("Institution"),
  async (req, res) => {
    const openOpportunities = await Opportunity.countDocuments({
      status: "Open",
    });

    res.status(200).json({
      openOpportunities,
    });
  },
);
module.exports = router;
