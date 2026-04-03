import Course from "../models/Course.js";

export const getInstructorDashboard = async (req, res, next) => {
  try {
    const courses = await Course.find({ instructor: req.user._id }).sort({ createdAt: -1 });

    const totalCourses = courses.length;
    const totalStudents = courses.reduce(
      (sum, course) => sum + (course.enrolledStudents || 0),
      0
    );
    const totalRevenue = courses.reduce((sum, course) => sum + (course.revenue || 0), 0);
    const pendingAssignments = courses.reduce(
      (sum, course) => sum + (course.assignmentsCount || 0),
      0
    );

    return res.status(200).json({
      modules: [
        "My Courses",
        "Add New Course",
        "Students Enrolled",
        "Assignments & Quiz",
        "Course Analytics",
        "Earnings Overview",
        "Notifications",
        "Profile Settings",
      ],
      output: {
        totalCourses,
        totalStudents,
        assignmentPending: pendingAssignments,
        earningsSummary: totalRevenue,
        recentStudentActivity: Math.max(totalStudents - pendingAssignments, 0),
      },
      courses,
    });
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const {
      title,
      description,
      imageUrl = "",
      materials = [],
      videos = [],
      assignmentsCount = 0,
    } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Course title is required" });
    }

    const normalizedImageUrl = String(imageUrl || "").trim();

    if (normalizedImageUrl) {
      try {
        const parsedUrl = new URL(normalizedImageUrl);
        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          return res.status(400).json({ message: "Image URL must start with http or https" });
        }
      } catch {
        return res.status(400).json({ message: "Please provide a valid course image URL" });
      }
    }

    const course = await Course.create({
      title,
      description,
      imageUrl: normalizedImageUrl,
      materials,
      videos,
      assignmentsCount,
      instructor: req.user._id,
    });

    return res.status(201).json({ message: "Course created", course });
  } catch (error) {
    next(error);
  }
};

export const listInstructorCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ instructor: req.user._id }).sort({ updatedAt: -1 });
    return res.status(200).json({ courses });
  } catch (error) {
    next(error);
  }
};
