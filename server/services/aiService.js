const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const model = process.env.OPENAI_MODEL || "gpt-5.5";

/*
  Local fallback for demo mode.

  This is NOT an LLM response.
  It generates a personalized explanation from the real
  SkillBridge data so the demo continues to work when the
  external AI API is unavailable.
*/
function generateDemoAnalysis({
  student,
  opportunity,
  matchPercentage,
  matchedSkills,
  missingSkills,
  assessment,
}) {
  const matchedText =
    matchedSkills.length > 0
      ? matchedSkills.join(", ")
      : "No required skills matched yet";

  const missingText =
    missingSkills.length > 0
      ? missingSkills.join(", ")
      : "No major required-skill gaps identified";

  const assessmentScore = assessment?.overallScore ?? null;

  const summary =
    matchPercentage >= 80
      ? `${student.name || "The student"} has a strong current alignment with the ${opportunity.title} opportunity at ${opportunity.organization}. The profile already covers most of the required skills, with only a small number of gaps to address.`
      : matchPercentage >= 50
        ? `${student.name || "The student"} has a moderate alignment with the ${opportunity.title} opportunity. The profile already contains several relevant skills, but some required competencies still need development.`
        : `${student.name || "The student"} currently has limited alignment with the ${opportunity.title} opportunity. The profile has some relevant foundations, but several required skills should be developed before applying strongly to similar roles.`;

  const strengths =
    matchedSkills.length > 0
      ? matchedSkills
          .slice(0, 4)
          .map(
            (skill) =>
              `${skill} is already present in the student's profile and directly matches a requirement of this opportunity.`,
          )
      : [
          "The student has an existing SkillBridge profile that can be developed further.",
          "The assessment and skill profile provide a baseline for targeted improvement.",
        ];

  const gapDetails =
    missingSkills.length > 0
      ? missingSkills
          .slice(0, 5)
          .map(
            (skill) =>
              `${skill} is currently missing from the recorded skill profile and should be developed because it is explicitly required for this opportunity.`,
          )
      : [
          "No major required-skill gaps were identified from the current profile.",
        ];

  const actionPlan = [];

  if (missingSkills.length > 0) {
    actionPlan.push(
      `Prioritize ${missingSkills
        .slice(0, 2)
        .join(" and ")} as the first learning targets.`,
    );
  }

  if (missingSkills.length > 2) {
    actionPlan.push(
      `Build practical projects that use ${missingSkills
        .slice(2, 4)
        .join(" and ")}.`,
    );
  }

  if (matchedSkills.length > 0) {
    actionPlan.push(
      `Strengthen the existing ${matchedSkills
        .slice(0, 2)
        .join(" and ")} skills through hands-on implementation.`,
    );
  }

  actionPlan.push(
    "Complete relevant learning programs and update the SkillBridge profile as new competencies are acquired.",
  );

  actionPlan.push(
    "Recheck the opportunity match after improving the identified skill gaps.",
  );

  const careerNote =
    student.interests?.length > 0
      ? `This opportunity can be evaluated against the student's stated interests in ${student.interests
          .slice(0, 3)
          .join(", ")}.`
      : `This opportunity is aligned with the student's current recorded skill direction and can be used to guide the next stage of skill development.`;

  return `SUMMARY
${summary}

STRENGTHS
${strengths.map((item) => `- ${item}`).join("\n")}

SKILL_GAPS
${gapDetails.map((item) => `- ${item}`).join("\n")}

ACTION_PLAN
${actionPlan
  .slice(0, 5)
  .map((item, index) => `${index + 1}. ${item}`)
  .join("\n")}

CAREER_NOTE
${careerNote}

CURRENT_MATCH
${matchPercentage}%

MATCHED_SKILLS
${matchedText}

MISSING_SKILLS
${missingText}

ASSESSMENT_SCORE
${assessmentScore !== null ? `${assessmentScore}%` : "Not available"}

MODE
SkillBridge Demo Analysis`;
}

/*
  Real OpenAI analysis.
*/
async function generateOpenAIAnalysis({
  student,
  opportunity,
  matchPercentage,
  matchedSkills,
  missingSkills,
  assessment,
}) {
  const prompt = `
You are the career guidance AI inside SkillBridge.

Analyze a student's fit for an opportunity using ONLY the
information supplied below.

IMPORTANT:
- The match percentage is calculated by SkillBridge.
- Do NOT change the match percentage.
- Do NOT invent skills, projects, certificates, experience,
  achievements, or qualifications.
- Do not promise selection or employment.
- Give practical and concise guidance.

STUDENT
Name: ${student.name || "Student"}
Institution: ${student.institution || "Not specified"}
Department: ${student.department || "Not specified"}

Technical Skills:
${JSON.stringify(student.skills || [])}

Professional Skills:
${JSON.stringify(student.softSkills || [])}

Interests:
${JSON.stringify(student.interests || [])}

Assessment:
${JSON.stringify(assessment || null)}

OPPORTUNITY
Title: ${opportunity.title}
Organization: ${opportunity.organization}
Type: ${opportunity.type}
Description: ${opportunity.description || "Not provided"}

Required Skills:
${JSON.stringify(opportunity.skillsRequired || [])}

MATCH
Percentage: ${matchPercentage}%
Matched Skills:
${JSON.stringify(matchedSkills)}

Missing Skills:
${JSON.stringify(missingSkills)}

Return exactly these sections:

SUMMARY
2-3 sentences explaining the current fit.

STRENGTHS
2-4 specific strengths.

SKILL_GAPS
Explain the most important missing skills and why they matter.

ACTION_PLAN
Give 3-5 practical next actions in priority order.

CAREER_NOTE
Briefly explain how this opportunity relates to the student's interests.
`;

  const response = await client.responses.create({
    model,
    instructions:
      "You are a precise, evidence-based career guidance assistant.",
    input: prompt,
  });

  return response.output_text;
}

/*
  Public function.

  First tries real OpenAI.
  If OpenAI is unavailable because of missing credits,
  authentication, quota, or another API problem, the
  SkillBridge demo falls back to a local data-driven analysis.
*/
async function generateSkillGapAnalysis(data) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return generateDemoAnalysis(data);
    }

    return await generateOpenAIAnalysis(data);
  } catch (error) {
    console.error("OpenAI unavailable. Using SkillBridge demo analysis.", {
      status: error.status,
      code: error.code,
    });

    return generateDemoAnalysis(data);
  }
}

module.exports = {
  generateSkillGapAnalysis,
};
