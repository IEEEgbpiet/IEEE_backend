import Directory from "../../../models/Directory.js";

const syncStudentDirectory = async (members) => {
  for (const member of members) {
    const instituteId = String(member.instituteId).trim();

    // Extract first two digits
    const batchPrefix = instituteId.slice(0, 2);

    if (!/^\d{2}/.test(instituteId)) {
      throw new Error(`Invalid institute ID: ${instituteId}`);
    }

    // Calculate batch year
    const batchYear = 2000 + Number(batchPrefix) + 4;

    const studentData = {
      instituteId,
      name: member.name.trim(),
      branch: member.branch.trim().toUpperCase(),
      year: Number(member.year),
      batchYear,
      email: member.email?.trim().toLowerCase(),
      phone: member.phone?.trim(),
    };

    try {
      await Directory.updateOne(
        { instituteId },

        {
          $setOnInsert: studentData,
        },

        {
          upsert: true,
        }
      );
    } catch (error) {
      // Another concurrent request may have inserted this student.
      if (error.code === 11000) {
        continue;
      }

      throw error;
    }
  }
};

export default syncStudentDirectory;