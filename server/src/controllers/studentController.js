const defaultCourseBlueprints = [
  {
    id: "course-webdev",
    title: "Full Stack Web Development",
    totalLessons: 20,
    completedLessons: 8,
  },
  {
    id: "course-react",
    title: "React Mastery",
    totalLessons: 16,
    completedLessons: 10,
  },
  {
    id: "course-mongodb",
    title: "MongoDB Fundamentals",
    totalLessons: 12,
    completedLessons: 6,
  },
];

const phaseRules = [
  { key: "onboarding", name: "Onboarding", threshold: 25 },
  { key: "foundation", name: "Foundation", threshold: 50 },
  { key: "project", name: "Project Phase", threshold: 75 },
  { key: "capstone", name: "Capstone", threshold: 100 },
];

const studentCourseStore = new Map();

const getProgressPercentage = (course) => {
  if (!course.totalLessons) return 0;
  return Math.min(100, Math.round((course.completedLessons / course.totalLessons) * 100));
};

const getCurrentPhase = (percentage) => {
  const phase = phaseRules.find((item) => percentage <= item.threshold);
  return phase ? phase.name : phaseRules[phaseRules.length - 1].name;
};

const getPhases = (percentage) => {
  return phaseRules.map((phase) => {
    if (percentage >= phase.threshold) {
      return { ...phase, status: "completed" };
    }

    const previousThreshold =
      phaseRules.find((item) => item.threshold < phase.threshold)?.threshold || 0;

    if (percentage > previousThreshold) {
      return { ...phase, status: "in-progress" };
    }

    return { ...phase, status: "pending" };
  });
};

const formatCourse = (course) => {
  const progressPercentage = getProgressPercentage(course);
  const isCompleted = progressPercentage >= 100;

  return {
    ...course,
    progressPercentage,
    isCompleted,
    currentPhase: getCurrentPhase(progressPercentage),
    phases: getPhases(progressPercentage),
  };
};

const getOrCreateUserCourses = (userId) => {
  if (!studentCourseStore.has(userId)) {
    const clonedCourses = defaultCourseBlueprints.map((course) => ({ ...course }));
    studentCourseStore.set(userId, clonedCourses);
  }

  return studentCourseStore.get(userId);
};

const getDashboardPayload = (courses) => {
  const formattedCourses = courses.map(formatCourse);

  const totalLessons = formattedCourses.reduce(
    (sum, course) => sum + course.totalLessons,
    0
  );
  const completedLessons = formattedCourses.reduce(
    (sum, course) => sum + course.completedLessons,
    0
  );
  const pendingLessons = Math.max(totalLessons - completedLessons, 0);
  const averageProgress = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

  return {
    modules: [
      "My Courses",
      "Continue Learning",
      "Assignments",
      "Quiz/Test Results",
      "Notifications",
      "Progress Chart",
      "Profile Settings",
      "Online Coding Environment",
    ],
    output: {
      courseProgressPercentage: averageProgress,
      completedVsPendingLessons: {
        completed: completedLessons,
        pending: pendingLessons,
      },
      assignmentSubmissionStatus: pendingLessons > 0 ? "In progress" : "All submitted",
      recentLearningActivity:
        formattedCourses.find((course) => !course.isCompleted)?.title ||
        "All enrolled courses completed",
      recommendedCourses: [
        "Advanced JavaScript",
        "Data Structures for Interviews",
        "System Design Basics",
      ],
    },
    enrolledCourses: formattedCourses,
  };
};

export const getStudentDashboard = async (req, res) => {
  const userId = String(req.user._id);
  const courses = getOrCreateUserCourses(userId);

  return res.status(200).json(getDashboardPayload(courses));
};

export const updateCourseProgress = async (req, res) => {
  const userId = String(req.user._id);
  const { courseId } = req.params;
  const { completedLessons, action } = req.body;
  const courses = getOrCreateUserCourses(userId);

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  if (action === "advance") {
    course.completedLessons = Math.min(course.totalLessons, course.completedLessons + 1);
  } else if (typeof completedLessons === "number") {
    course.completedLessons = Math.max(
      0,
      Math.min(course.totalLessons, Math.floor(completedLessons))
    );
  } else {
    return res.status(400).json({
      message: "Provide action=advance or completedLessons number",
    });
  }

  return res.status(200).json({
    message: "Progress updated",
    course: formatCourse(course),
    dashboard: getDashboardPayload(courses),
  });
};

export const getCourseCertificate = async (req, res) => {
  const userId = String(req.user._id);
  const { courseId } = req.params;
  const courses = getOrCreateUserCourses(userId);

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  const formattedCourse = formatCourse(course);

  if (!formattedCourse.isCompleted) {
    return res.status(400).json({
      message: "Course is not completed yet. Finish all lessons to generate certificate.",
    });
  }

  return res.status(200).json({
    certificate: {
      certificateId: `CERT-${course.id}-${Date.now()}`,
      courseTitle: formattedCourse.title,
      studentName: req.user.name,
      issuedAt: new Date().toISOString(),
      message: `${req.user.name} has successfully completed ${formattedCourse.title}.`,
    },
  });
};
