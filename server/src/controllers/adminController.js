import User from "../models/User.js";
import Course from "../models/Course.js";

export const getAdminDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalCourses, instructors] = await Promise.all([
      User.countDocuments(),
      Course.countDocuments(),
      User.countDocuments({ role: "instructor" }),
    ]);

    return res.status(200).json({
      output: {
        totalUsers,
        totalCourses,
        totalInstructors: instructors,
      },
    });
  } catch (error) {
    next(error);
  }
};
