const normalizeSkill = (skill) => {
  return skill.toLowerCase().trim().replace(/\s+/g, " ");
};

const calculateSkillGap = (studentSkills, requiredSkills) => {
  const studentSkillNames = studentSkills.map((skill) =>
    normalizeSkill(skill.name),
  );

  const matchedSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((requiredSkill) => {
    const normalizedRequired = normalizeSkill(requiredSkill);

    if (studentSkillNames.includes(normalizedRequired)) {
      matchedSkills.push(requiredSkill);
    } else {
      missingSkills.push(requiredSkill);
    }
  });

  const totalRequired = requiredSkills.length;

  const matchPercentage =
    totalRequired > 0
      ? Math.round((matchedSkills.length / totalRequired) * 100)
      : 0;

  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
  };
};

module.exports = {
  calculateSkillGap,
};
