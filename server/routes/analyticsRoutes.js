const express = require("express");

const User = require("../models/User");
const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");
const Assessment = require("../models/Assessment");
const InternshipRecord = require("../models/InternshipRecord");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

/*
  All analytics routes are restricted to Institution users.
*/
router.use(protect, authorize("Institution"));

/*
  Get all students belonging to the institution.

  If the institution admin has an institution value,
  analytics are limited to that institution.

  If institution is empty, all students are used.
*/
async function getInstitutionStudents(institution) {
  const query = {
    role: "Student",
  };

  if (institution && institution.trim()) {
    query.institution = institution.trim();
  }

  return User.find(query).select(
    "_id name department skills softSkills skillGaps profileCompleted assessmentCompleted assessmentScore",
  );
}

/* =========================================================
   1. INSTITUTION OVERVIEW
   GET /api/analytics/institution/overview
========================================================= */

router.get("/institution/overview", async (req, res) => {
  try {
    const students = await getInstitutionStudents(req.user.institution);

    const studentIds = students.map((student) => student._id);

    const [
      totalStudents,
      profileCompletedStudents,
      assessmentCompletedStudents,
      assessmentScoreResult,
      totalApplications,
      selectedApplications,
      activeInternships,
      completedInternships,
      activeOpportunities,
    ] = await Promise.all([
      User.countDocuments({
        role: "Student",
        ...(req.user.institution ? { institution: req.user.institution } : {}),
      }),

      User.countDocuments({
        role: "Student",
        profileCompleted: true,
        ...(req.user.institution ? { institution: req.user.institution } : {}),
      }),

      User.countDocuments({
        role: "Student",
        assessmentCompleted: true,
        ...(req.user.institution ? { institution: req.user.institution } : {}),
      }),

      Assessment.aggregate([
        {
          $match: {
            student: { $in: studentIds },
          },
        },
        {
          $group: {
            _id: null,
            averageScore: {
              $avg: "$overallScore",
            },
          },
        },
      ]),

      Application.countDocuments({
        student: { $in: studentIds },
      }),

      Application.countDocuments({
        student: { $in: studentIds },
        status: "Selected",
      }),

      InternshipRecord.countDocuments({
        student: { $in: studentIds },
        status: {
          $in: ["Not Started", "In Progress"],
        },
      }),

      InternshipRecord.countDocuments({
        student: { $in: studentIds },
        status: "Completed",
      }),

      Opportunity.countDocuments({
        status: "Open",
      }),
    ]);

    const partners = await Opportunity.distinct("organization");

    const placementReadiness =
      totalStudents > 0
        ? Number(((selectedApplications / totalStudents) * 100).toFixed(1))
        : 0;

    const profileCompletionRate =
      totalStudents > 0
        ? Number(((profileCompletedStudents / totalStudents) * 100).toFixed(1))
        : 0;

    const assessmentCompletionRate =
      totalStudents > 0
        ? Number(
            ((assessmentCompletedStudents / totalStudents) * 100).toFixed(1),
          )
        : 0;

    res.json({
      overview: {
        totalStudents,
        profileCompletedStudents,
        assessmentCompletedStudents,
        averageAssessmentScore: Number(
          (assessmentScoreResult[0]?.averageScore || 0).toFixed(1),
        ),
        totalApplications,
        selectedApplications,
        activeInternships,
        completedInternships,
        activeOpportunities,
        activePartners: partners.filter(Boolean).length,
        placementReadiness,
        profileCompletionRate,
        assessmentCompletionRate,
      },
    });
  } catch (error) {
    console.error("Institution overview analytics error:", error);

    res.status(500).json({
      message: "Failed to load institution overview analytics.",
    });
  }
});

/* =========================================================
   2. SKILL ANALYTICS
   GET /api/analytics/institution/skills
========================================================= */

router.get("/institution/skills", async (req, res) => {
  try {
    const students = await getInstitutionStudents(req.user.institution);

    const technicalMap = {};
    const professionalMap = {};
    const gapMap = {};
    const departmentMap = {};

    let totalTechnicalRecords = 0;
    let totalProfessionalRecords = 0;

    students.forEach((student) => {
      const department = student.department?.trim() || "Not Specified";

      if (!departmentMap[department]) {
        departmentMap[department] = {
          department,
          students: 0,
          studentsWithSkills: 0,
          totalSkillRecords: 0,
          skillGapRecords: 0,
        };
      }

      departmentMap[department].students += 1;

      /* Technical skills */

      if (Array.isArray(student.skills)) {
        student.skills.forEach((skill) => {
          const name = skill.name?.trim();

          if (!name) return;

          const key = name.toLowerCase();

          if (!technicalMap[key]) {
            technicalMap[key] = {
              name,
              count: 0,
            };
          }

          technicalMap[key].count += 1;
          totalTechnicalRecords += 1;
        });
      }

      /* Professional / soft skills */

      if (Array.isArray(student.softSkills)) {
        student.softSkills.forEach((skill) => {
          const name = skill.name?.trim();

          if (!name) return;

          const key = name.toLowerCase();

          if (!professionalMap[key]) {
            professionalMap[key] = {
              name,
              count: 0,
            };
          }

          professionalMap[key].count += 1;
          totalProfessionalRecords += 1;
        });
      }

      /* Students with at least one skill */

      if (
        (student.skills && student.skills.length > 0) ||
        (student.softSkills && student.softSkills.length > 0)
      ) {
        departmentMap[department].studentsWithSkills += 1;
      }

      departmentMap[department].totalSkillRecords +=
        (student.skills?.length || 0) + (student.softSkills?.length || 0);

      /* Skill gaps */

      if (Array.isArray(student.skillGaps)) {
        student.skillGaps.forEach((gap) => {
          const name = gap?.trim();

          if (!name) return;

          const key = name.toLowerCase();

          if (!gapMap[key]) {
            gapMap[key] = {
              skill: name,
              count: 0,
            };
          }

          gapMap[key].count += 1;

          departmentMap[department].skillGapRecords += 1;
        });
      }
    });

    const technicalSkills = Object.values(technicalMap).sort(
      (a, b) => b.count - a.count,
    );

    const professionalSkills = Object.values(professionalMap).sort(
      (a, b) => b.count - a.count,
    );

    const skillGaps = Object.values(gapMap).sort((a, b) => b.count - a.count);

    const departments = Object.values(departmentMap).sort(
      (a, b) => b.students - a.students,
    );

    res.json({
      summary: {
        totalStudents: students.length,

        studentsWithSkills: departments.reduce(
          (total, department) => total + department.studentsWithSkills,
          0,
        ),

        totalTechnicalRecords,

        totalProfessionalRecords,

        totalSkillRecords: totalTechnicalRecords + totalProfessionalRecords,

        totalSkillGaps: skillGaps.reduce((total, gap) => total + gap.count, 0),
      },

      technicalSkills,

      professionalSkills,

      topSkills: [...technicalSkills, ...professionalSkills]
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),

      skillGaps: skillGaps.slice(0, 15),

      departments,
    });
  } catch (error) {
    console.error("Skill analytics error:", error);

    res.status(500).json({
      message: "Failed to load skill analytics.",
    });
  }
});

/* =========================================================
   3. ASSESSMENT ANALYTICS
   GET /api/analytics/institution/assessments
========================================================= */

router.get("/institution/assessments", async (req, res) => {
  try {
    const students = await getInstitutionStudents(req.user.institution);

    const studentIds = students.map((student) => student._id);

    const [summaryResult, distributionResult, recentAssessments] =
      await Promise.all([
        Assessment.aggregate([
          {
            $match: {
              student: {
                $in: studentIds,
              },
            },
          },
          {
            $group: {
              _id: null,
              totalAssessments: {
                $sum: 1,
              },
              averageOverall: {
                $avg: "$overallScore",
              },
              averageTechnical: {
                $avg: "$technicalScore",
              },
              averageProfessional: {
                $avg: "$professionalScore",
              },
              averageAptitude: {
                $avg: "$aptitudeScore",
              },
            },
          },
        ]),

        Assessment.aggregate([
          {
            $match: {
              student: {
                $in: studentIds,
              },
            },
          },
          {
            $bucket: {
              groupBy: "$overallScore",
              boundaries: [0, 40, 60, 75, 90, 101],
              default: "Unknown",
              output: {
                count: {
                  $sum: 1,
                },
              },
            },
          },
        ]),

        Assessment.find({
          student: {
            $in: studentIds,
          },
        })
          .sort({
            completedAt: -1,
          })
          .limit(10)
          .populate("student", "name department"),
      ]);

    const summary = summaryResult[0] || {};

    const scoreDistribution = {
      "0-39": 0,
      "40-59": 0,
      "60-74": 0,
      "75-89": 0,
      "90-100": 0,
    };

    distributionResult.forEach((item) => {
      if (item._id === 0) {
        scoreDistribution["0-39"] = item.count;
      } else if (item._id === 40) {
        scoreDistribution["40-59"] = item.count;
      } else if (item._id === 60) {
        scoreDistribution["60-74"] = item.count;
      } else if (item._id === 75) {
        scoreDistribution["75-89"] = item.count;
      } else if (item._id === 90) {
        scoreDistribution["90-100"] = item.count;
      }
    });

    res.json({
      summary: {
        totalAssessments: summary.totalAssessments || 0,

        averageOverall: Number((summary.averageOverall || 0).toFixed(1)),

        averageTechnical: Number((summary.averageTechnical || 0).toFixed(1)),

        averageProfessional: Number(
          (summary.averageProfessional || 0).toFixed(1),
        ),

        averageAptitude: Number((summary.averageAptitude || 0).toFixed(1)),
      },

      scoreDistribution,

      recentAssessments: recentAssessments.map((assessment) => ({
        id: assessment._id,

        student: assessment.student?.name || "Unknown",

        department: assessment.student?.department || "Not Specified",

        overallScore: assessment.overallScore,

        technicalScore: assessment.technicalScore,

        professionalScore: assessment.professionalScore,

        aptitudeScore: assessment.aptitudeScore,

        completedAt: assessment.completedAt,
      })),
    });
  } catch (error) {
    console.error("Assessment analytics error:", error);

    res.status(500).json({
      message: "Failed to load assessment analytics.",
    });
  }
});

/* =========================================================
   4. INTERNSHIP ANALYTICS
   GET /api/analytics/institution/internships
========================================================= */

router.get("/institution/internships", async (req, res) => {
  try {
    const students = await getInstitutionStudents(req.user.institution);

    const studentIds = students.map((student) => student._id);

    const [statusStats, progressStats, internshipRecords] = await Promise.all([
      InternshipRecord.aggregate([
        {
          $match: {
            student: {
              $in: studentIds,
            },
          },
        },
        {
          $group: {
            _id: "$status",
            count: {
              $sum: 1,
            },
          },
        },
      ]),

      InternshipRecord.aggregate([
        {
          $match: {
            student: {
              $in: studentIds,
            },
          },
        },
        {
          $group: {
            _id: null,
            averageProgress: {
              $avg: "$progress",
            },
          },
        },
      ]),

      InternshipRecord.find({
        student: {
          $in: studentIds,
        },
      })
        .sort({
          createdAt: -1,
        })
        .limit(20)
        .populate("student", "name department")
        .populate("opportunity", "title organization type mode"),
    ]);

    const status = {
      "Not Started": 0,
      "In Progress": 0,
      Completed: 0,
    };

    statusStats.forEach((item) => {
      if (status[item._id] !== undefined) {
        status[item._id] = item.count;
      }
    });

    const totalInternships =
      status["Not Started"] + status["In Progress"] + status.Completed;

    const completionRate =
      totalInternships > 0
        ? Number(((status.Completed / totalInternships) * 100).toFixed(1))
        : 0;

    res.json({
      summary: {
        totalInternships,

        notStarted: status["Not Started"],

        inProgress: status["In Progress"],

        completed: status.Completed,

        averageProgress: Number(
          (progressStats[0]?.averageProgress || 0).toFixed(1),
        ),

        completionRate,
      },

      status,

      internships: internshipRecords.map((record) => ({
        id: record._id,

        student: record.student?.name || "Unknown",

        department: record.student?.department || "Not Specified",

        opportunity: record.opportunity?.title || "Unknown Opportunity",

        organization: record.opportunity?.organization || "Unknown",

        type: record.opportunity?.type || "Unknown",

        mode: record.opportunity?.mode || "Unknown",

        status: record.status,

        progress: record.progress,

        startDate: record.startDate,

        expectedEndDate: record.expectedEndDate,

        completedAt: record.completedAt,
      })),
    });
  } catch (error) {
    console.error("Internship analytics error:", error);

    res.status(500).json({
      message: "Failed to load internship analytics.",
    });
  }
});

/* =========================================================
   5. PLACEMENT ANALYTICS
   GET /api/analytics/institution/placements
========================================================= */

router.get("/institution/placements", async (req, res) => {
  try {
    const students = await getInstitutionStudents(req.user.institution);

    const studentIds = students.map((student) => student._id);

    const [statusStats, opportunityStats, applicationRecords] =
      await Promise.all([
        Application.aggregate([
          {
            $match: {
              student: {
                $in: studentIds,
              },
            },
          },
          {
            $group: {
              _id: "$status",
              count: {
                $sum: 1,
              },
            },
          },
        ]),

        Application.aggregate([
          {
            $match: {
              student: {
                $in: studentIds,
              },
            },
          },
          {
            $lookup: {
              from: "opportunities",
              localField: "opportunity",
              foreignField: "_id",
              as: "opportunityData",
            },
          },
          {
            $unwind: {
              path: "$opportunityData",
              preserveNullAndEmptyArrays: true,
            },
          },
          {
            $group: {
              _id: "$opportunityData.type",
              count: {
                $sum: 1,
              },
            },
          },
          {
            $sort: {
              count: -1,
            },
          },
        ]),

        Application.find({
          student: {
            $in: studentIds,
          },
        })
          .sort({
            createdAt: -1,
          })
          .limit(20)
          .populate("student", "name department")
          .populate("opportunity", "title organization type mode"),
      ]);

    const status = {
      Applied: 0,
      Shortlisted: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    };

    statusStats.forEach((item) => {
      if (status[item._id] !== undefined) {
        status[item._id] = item.count;
      }
    });

    const totalApplications = Object.values(status).reduce(
      (sum, count) => sum + count,
      0,
    );

    const selectedRate =
      totalApplications > 0
        ? Number(((status.Selected / totalApplications) * 100).toFixed(1))
        : 0;

    res.json({
      summary: {
        totalApplications,

        applied: status.Applied,

        shortlisted: status.Shortlisted,

        interview: status.Interview,

        selected: status.Selected,

        rejected: status.Rejected,

        selectedRate,
      },

      status,

      byOpportunityType: opportunityStats.map((item) => ({
        type: item._id || "Unknown",

        count: item.count,
      })),

      recentApplications: applicationRecords.map((application) => ({
        id: application._id,

        student: application.student?.name || "Unknown",

        department: application.student?.department || "Not Specified",

        opportunity: application.opportunity?.title || "Unknown",

        organization: application.opportunity?.organization || "Unknown",

        type: application.opportunity?.type || "Unknown",

        mode: application.opportunity?.mode || "Unknown",

        status: application.status,

        createdAt: application.createdAt,
      })),
    });
  } catch (error) {
    console.error("Placement analytics error:", error);

    res.status(500).json({
      message: "Failed to load placement analytics.",
    });
  }
});

/* =========================================================
   6. INDUSTRY / PARTNER ANALYTICS
   GET /api/analytics/institution/partners
========================================================= */

router.get("/institution/partners", async (req, res) => {
  try {
    const opportunities = await Opportunity.find({})
      .select("title organization type mode status postedBy createdAt")
      .populate("postedBy", "name role institution");

    const opportunityIds = opportunities.map((opportunity) => opportunity._id);

    const applications = await Application.find({
      opportunity: {
        $in: opportunityIds,
      },
    }).select("opportunity student status");

    const partnerMap = {};

    opportunities.forEach((opportunity) => {
      const organization =
        opportunity.organization?.trim() || "Unknown Organization";

      if (!partnerMap[organization]) {
        partnerMap[organization] = {
          organization,
          opportunities: 0,
          openOpportunities: 0,
          closedOpportunities: 0,
          applications: 0,
          selected: 0,
          types: {},
          contactRole: opportunity.postedBy?.role || "Unknown",
          institution: opportunity.postedBy?.institution || "",
        };
      }

      partnerMap[organization].opportunities += 1;

      if (opportunity.status === "Open") {
        partnerMap[organization].openOpportunities += 1;
      }

      if (opportunity.status === "Closed") {
        partnerMap[organization].closedOpportunities += 1;
      }

      const type = opportunity.type || "Unknown";

      if (!partnerMap[organization].types[type]) {
        partnerMap[organization].types[type] = 0;
      }

      partnerMap[organization].types[type] += 1;
    });

    applications.forEach((application) => {
      const opportunity = opportunities.find(
        (item) => String(item._id) === String(application.opportunity),
      );

      if (!opportunity) {
        return;
      }

      const organization =
        opportunity.organization?.trim() || "Unknown Organization";

      if (!partnerMap[organization]) {
        return;
      }

      partnerMap[organization].applications += 1;

      if (application.status === "Selected") {
        partnerMap[organization].selected += 1;
      }
    });

    const partners = Object.values(partnerMap)
      .map((partner) => ({
        ...partner,

        types: Object.entries(partner.types).map(([type, count]) => ({
          type,
          count,
        })),

        selectionRate:
          partner.applications > 0
            ? Number(
                ((partner.selected / partner.applications) * 100).toFixed(1),
              )
            : 0,
      }))
      .sort(
        (a, b) =>
          b.applications - a.applications || b.opportunities - a.opportunities,
      );

    res.json({
      summary: {
        totalPartners: partners.length,

        totalOpportunities: opportunities.length,

        openOpportunities: opportunities.filter(
          (opportunity) => opportunity.status === "Open",
        ).length,

        totalApplications: applications.length,

        totalSelected: applications.filter(
          (application) => application.status === "Selected",
        ).length,
      },

      partners,
    });
  } catch (error) {
    console.error("Partner analytics error:", error);

    res.status(500).json({
      message: "Failed to load partner analytics.",
    });
  }
});

module.exports = router;
